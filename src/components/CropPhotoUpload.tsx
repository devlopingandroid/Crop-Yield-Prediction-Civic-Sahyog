// src/components/CropPhotoUpload.tsx
import React, { useState } from 'react';
import { View, Button, Image, Text, ActivityIndicator, StyleSheet, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

interface CropAnalysisData {
  crop_name: string;
  risk_level: string;
  risk_percentage: number;
  is_in_danger: boolean;
  disease_detected: string;
  ai_recommendations: string[];
  additional_notes: string;
}

interface ApiResponse {
  status: string;
  data: CropAnalysisData;
  timestamp: string;
}

interface SelectedImage {
  uri: string;
  type?: string;
  fileName?: string;
}

const CropPhotoUpload: React.FC = () => {
  const [photo, setPhoto] = useState<SelectedImage | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChoosePhoto = async (): Promise<void> => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setPhoto({
          uri: asset.uri,
          type: asset.type || 'image',
          fileName: asset.fileName || 'crop-image.jpg',
        });
        setResponse(null);
        setError(null);
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const handleUploadPhoto = async (): Promise<void> => {
    if (!photo) {
      Alert.alert('Error', 'Please select a photo first');
      return;
    }

    setUploading(true);
    setError(null);

    const formData = new FormData();
    
    // TypeScript ke liye proper type casting
    formData.append('image', {
      uri: photo.uri,
      type: 'image/jpeg',
      name: photo.fileName || 'crop-image.jpg',
    } as any);

    try {
      const res = await fetch('https://chakshuarora12344.app.n8n.cloud/webhook-test/crop', {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const data: ApiResponse = await res.json();
      
      if (data.status === 'success') {
        setResponse(data);
      } else {
        setError('Analysis failed. Please try again.');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError('Failed to upload image: ' + errorMessage);
      Alert.alert('Upload Error', errorMessage);
    } finally {
      setUploading(false);
    }
  };

  const getRiskColor = (level: string): string => {
    switch (level.toLowerCase()) {
      case 'high':
        return '#d32f2f';
      case 'medium':
        return '#f57c00';
      case 'low':
        return '#388e3c';
      default:
        return '#333';
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Crop Disease Analysis</Text>

      <Button title="Choose Crop Photo" onPress={handleChoosePhoto} color="#4CAF50" />
      
      {photo && (
        <View style={styles.imageContainer}>
          <Image source={{ uri: photo.uri }} style={styles.image} />
          <Button 
            title={uploading ? "Analyzing..." : "Analyze Crop"} 
            onPress={handleUploadPhoto}
            disabled={uploading}
            color="#2196F3"
          />
        </View>
      )}

      {uploading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2196F3" />
          <Text style={styles.loadingText}>Analyzing crop image...</Text>
        </View>
      )}

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.error}>{error}</Text>
        </View>
      )}

      {response && response.status === 'success' && (
        <View style={styles.responseContainer}>
          <Text style={styles.title}>Analysis Results</Text>
          
          <View style={styles.resultRow}>
            <Text style={styles.label}>Crop Name:</Text>
            <Text style={styles.value}>{response.data.crop_name}</Text>
          </View>

          <View style={styles.resultRow}>
            <Text style={styles.label}>Disease Detected:</Text>
            <Text style={[styles.value, styles.boldValue]}>
              {response.data.disease_detected}
            </Text>
          </View>

          <View style={[styles.resultRow, styles.riskContainer]}>
            <Text style={styles.label}>Risk Level:</Text>
            <Text style={[
              styles.value, 
              styles.boldValue,
              { color: getRiskColor(response.data.risk_level) }
            ]}>
              {response.data.risk_level} ({response.data.risk_percentage}%)
            </Text>
          </View>

          <View style={styles.resultRow}>
            <Text style={styles.label}>Danger Status:</Text>
            <Text style={[
              styles.value, 
              styles.boldValue,
              response.data.is_in_danger && styles.danger
            ]}>
              {response.data.is_in_danger ? '⚠️ ALERT: In Danger' : '✓ Safe'}
            </Text>
          </View>

          <View style={styles.recommendationsSection}>
            <Text style={styles.sectionTitle}>AI Recommendations:</Text>
            {response.data.ai_recommendations.map((rec: string, index: number) => (
              <View key={index} style={styles.recommendation}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.recommendationText}>{rec}</Text>
              </View>
            ))}
          </View>

          {response.data.additional_notes && (
            <View style={styles.notesSection}>
              <Text style={styles.sectionTitle}>Additional Notes:</Text>
              <Text style={styles.notesText}>{response.data.additional_notes}</Text>
            </View>
          )}

          <Text style={styles.timestamp}>
            Analysis Time: {new Date(response.timestamp).toLocaleString('en-IN', { 
              timeZone: 'Asia/Kolkata' 
            })}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2c3e50',
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  image: {
    width: 300,
    height: 300,
    marginVertical: 15,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ddd',
  },
  loadingContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    backgroundColor: '#ffebee',
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
  },
  error: {
    color: '#c62828',
    fontSize: 14,
    textAlign: 'center',
  },
  responseContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#2c3e50',
    textAlign: 'center',
  },
  resultRow: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 10,
    color: '#555',
  },
  value: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  boldValue: {
    fontWeight: 'bold',
  },
  riskContainer: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginVertical: 5,
  },
  danger: {
    color: '#d32f2f',
    fontSize: 18,
  },
  recommendationsSection: {
    marginTop: 15,
    padding: 12,
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1976d2',
  },
  recommendation: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingRight: 10,
  },
  bullet: {
    fontSize: 16,
    marginRight: 8,
    color: '#1976d2',
    fontWeight: 'bold',
  },
  recommendationText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  notesSection: {
    marginTop: 15,
    padding: 12,
    backgroundColor: '#fff3e0',
    borderRadius: 8,
  },
  notesText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    fontStyle: 'italic',
  },
  timestamp: {
    marginTop: 15,
    fontSize: 12,
    color: '#777',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default CropPhotoUpload;
