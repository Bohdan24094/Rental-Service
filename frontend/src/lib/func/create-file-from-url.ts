export default async function createFileFromUrl(url: URL) {
  let response = await fetch(`http://localhost:5054${url}`);
  let data = await response.blob();
  let metadata = {
    type: "image/jpeg",
  };
  let file = new File([data], "test.jpg", metadata);
  return file;
  // ... do something with the file or return it
}
