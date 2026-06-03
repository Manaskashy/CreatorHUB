import { storage } from '../config/firebase';

// Uploads a local file/uri to storage path and returns the download URL
export const uploadImage = async (uri: string, path: string): Promise<string> => {
    const ref = storage().ref(path);
    await ref.putFile(uri);
    return await ref.getDownloadURL();
};
