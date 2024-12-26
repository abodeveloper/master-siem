import { ImageFormInterface, ImageInterface } from 'interfaces/api/image.interface';
import { get } from 'lodash';

export function prepareImageDto(item: ImageFormInterface): Promise<any> {
  const name = get(item, 'name');
  const imagetype = get(item, 'imagetype');

  return new Promise((resolve, reject) => {
    const file = get(item, 'image'); // Tipni tekshirish uchun olib ko‘ramiz

    // File bo‘lganligini tekshirish
    if (file instanceof File) {
      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = () => {
        const base64Image = reader.result?.toString().split(',')[1]; // Base64 stringning "data:image/..." qismini olib tashlaymiz
        resolve({
          ...(name && { name }),
          ...(base64Image && { image: base64Image }), // Base64 rasmni qo‘shamiz
          ...(imagetype && { imagetype })
        });
      };

      reader.onerror = (error) => {
        console.error('Base64 image conversion error:', error);
        reject(error);
      };
    } else {
      console.error('Image is not of type File:', file); // Xatoni yozib boramiz
      reject(new Error('Image is not a valid file.'));
    }
  });
}

export function prepareImageForEditDto(item: ImageInterface) {
  const name = get(item, 'name');
  const image = get(item, 'image');

  return {
    ...(name && { name }),
    ...(image && { preview_image: image })
  };
}
