const photoInput = document.getElementById('profilePhotoInput');

if (photoInput) {
  const preview = document.getElementById('profilePhotoPreview');
  const photoButton = document.getElementById('profilePhotoButton');
  const errorMessage = document.getElementById('profilePhotoError');
  let previewUrl;

  photoButton.addEventListener('click', () => photoInput.click());

  photoInput.addEventListener('change', () => {
    const file = photoInput.files?.[0];
    errorMessage.textContent = '';
    preview.classList.remove('has-image');

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = undefined;

    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      errorMessage.textContent = 'Choose a JPG, PNG, or WEBP image.';
      photoInput.value = '';
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    previewUrl = imageUrl;
    const image = new Image();

    image.onload = () => {
      if (previewUrl !== imageUrl) {
        URL.revokeObjectURL(imageUrl);
        return;
      }

      if (image.width < 400 || image.height < 400) {
        errorMessage.textContent = 'Choose an image that is at least 400×400px.';
        photoInput.value = '';
        URL.revokeObjectURL(imageUrl);
        previewUrl = undefined;
        return;
      }

      preview.querySelector('.profile-photo__image').src = imageUrl;
      preview.classList.add('has-image');
    };

    image.onerror = () => {
      if (previewUrl !== imageUrl) {
        URL.revokeObjectURL(imageUrl);
        return;
      }

      errorMessage.textContent = 'The selected image could not be loaded. Choose another image.';
      photoInput.value = '';
      URL.revokeObjectURL(imageUrl);
      previewUrl = undefined;
    };

    image.src = imageUrl;
  });
}
