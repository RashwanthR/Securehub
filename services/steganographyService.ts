export const steganographyService = {
    // Encodes a message into an image using LSB
    encode: (imageFile: File, message: string): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    if (!ctx) {
                        reject('Could not get canvas context');
                        return;
                    }

                    canvas.width = img.width;
                    canvas.height = img.height;
                    ctx.drawImage(img, 0, 0);

                    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                    const data = imageData.data;

                    // Prepare message: Length prefix + Message + Null terminator
                    // We use a simple delimiter based approach for this demo:
                    // Format: [START]message[END]
                    const fullMessage = `[START]${message}[END]`;
                    const binaryMessage = textToBinary(fullMessage);

                    if (binaryMessage.length > data.length / 4) {
                        reject('Message is too long for this image');
                        return;
                    }

                    let dataIndex = 0;
                    for (let i = 0; i < binaryMessage.length; i++) {
                        // Get current pixel value
                        const pixelPart = data[dataIndex];

                        // Clear LSB
                        const cleared = pixelPart & 0xFE;

                        // Set LSB to bit from message
                        const bit = parseInt(binaryMessage[i]);
                        data[dataIndex] = cleared | bit;

                        // Move to next channel (R->G->B->A->R...)
                        // We skip Alpha channel usually to avoid visible transprency artifacts, 
                        // but for simple LSB on canvas, modifying RGB is standard.
                        // Let's modify R, G, B, skip A (every 4th)
                        dataIndex++;
                        if ((dataIndex + 1) % 4 === 0) {
                            dataIndex++;
                        }
                    }

                    ctx.putImageData(imageData, 0, 0);
                    resolve(canvas.toDataURL('image/png'));
                };
                img.src = e.target?.result as string;
            };
            reader.readAsDataURL(imageFile);
        });
    },

    // Decodes a message from an image using LSB
    decode: (imageFile: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    if (!ctx) {
                        reject('Could not get canvas context');
                        return;
                    }

                    canvas.width = img.width;
                    canvas.height = img.height;
                    ctx.drawImage(img, 0, 0);

                    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                    const data = imageData.data;

                    let binaryMessage = '';
                    let dataIndex = 0;

                    // We don't know the length, so we look for our [END] marker or just read a chunk
                    // For efficiency in this demo, we'll read up to 10000 bits or until we find the marker
                    // Realistically we should encode length in the first 32 bits.

                    // Let's read enough bits to potentially find [START] and [END]
                    // Optimization: Decoding every pixel is slow for massive images.

                    for (let i = 0; i < data.length; i++) {
                        // Same logic: skip alpha
                        if ((i + 1) % 4 === 0) continue;

                        const byte = data[i];
                        const bit = byte & 1;
                        binaryMessage += bit;
                    }

                    const text = binaryToText(binaryMessage);

                    // Look for markers
                    const startIndex = text.indexOf('[START]');
                    const endIndex = text.indexOf('[END]');

                    if (startIndex !== -1 && endIndex !== -1 && endIndex > startIndex) {
                        resolve(text.substring(startIndex + 7, endIndex));
                    } else {
                        resolve(''); // No valid message found
                    }
                };
                img.src = e.target?.result as string;
            };
            reader.readAsDataURL(imageFile);
        });
    }
};

// Helpers
function textToBinary(text: string) {
    return text.split('').map(char => {
        return char.charCodeAt(0).toString(2).padStart(8, '0');
    }).join('');
}

function binaryToText(binary: string) {
    let text = '';
    // Process in 8-bit chunks
    for (let i = 0; i < binary.length; i += 8) {
        const byte = binary.substr(i, 8);
        if (byte.length < 8) break;
        text += String.fromCharCode(parseInt(byte, 2));

        // Optimization: Stop if we find the [END] tag logic prematurely? 
        // binaryToText operates on the whole string which might be huge.
        // For this demo, let's keep it simple, but in production we'd stream this.

        // Quick check for ending to abort early (optimization)
        if (text.endsWith('[END]')) break;
    }
    return text;
}
