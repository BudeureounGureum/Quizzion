import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ImageService {
  
  /**
   * Converts a File object to a base64 data URL for preview purposes
   * @param file The image file to convert
   * @returns Promise that resolves with the base64 data URL string, or null if conversion fails
   */
  fileToDataUrl(file: File): Promise<string | null> {
    return new Promise((resolve, reject) => {
      if (!file) {
        resolve(null);
        return;
      }

      const reader = new FileReader();
      
      reader.onload = (e) => {
        const result = e.target?.result as string;
        resolve(result);
      };
      
      reader.onerror = (error) => {
        console.error('Error reading file:', error);
        reject(error);
      };
      
      reader.readAsDataURL(file);
    });
  }

  /**
   * Converts multiple File objects to base64 data URLs
   * @param files Array of image files to convert
   * @returns Promise that resolves with an array of base64 data URL strings
   */
  async filesToDataUrls(files: File[]): Promise<string[]> {
    const promises = files.map(file => this.fileToDataUrl(file));
    const results = await Promise.all(promises);
    return results.filter(result => result !== null) as string[];
  }

  /**
   * Gets the full URL for an image stored in the public folder or from backend
   * @param imagePath The image path (e.g., "einstein.jpg" or "/uploads/einstein.jpg")
   * @returns The full accessible URL
   */
  getImageUrl(imagePath: string | null | undefined): string {
    if (!imagePath) return '';
    
    if (imagePath.startsWith('data:')) {
      return imagePath;
    }
    
    return imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;
  }
}
