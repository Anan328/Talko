export const formatDate = (date) => {
  const d = new Date(date);
  const h = d.getHours();
  const m = d.getMinutes();

  const hours = h % 12 || 12;
  const minutes = m < 10 ? "0" + m : m;
  const ampm = h >= 12 ? "pm" : "am";

  return `${hours < 10 ? "0" + hours : hours}:${minutes} ${ampm}`;
};

export const downloadMedia = (e, originalImage) => {
  e.preventDefault();
  try {
    fetch(originalImage)
      .then((resp) => {
        return resp.blob(); // blob means binary large object
      })
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.style.display = "none";
        a.href = url;
        const nameSplit = originalImage.split("/");
        const duplicateName = nameSplit.pop();
        a.download = "" + duplicateName + "";
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      })
      .catch((error) => {
        console.log("Error while downloading the image", error.message);
      });
  } catch (error) {
    console.log("Error while downloading the image", error.message);
  }
};
