const fileSystem = {
  name: "root",
  isFolder: true,
  items: [
    {
      name: "Documents",
      isFolder: true,
      items: [
        { name: "Resume.pdf", isFolder: false },
        { name: "CoverLetter.docx", isFolder: false },
      ],
    },
    {
      name: "Pictures",
      isFolder: true,
      items: [
        { name: "photo1.png", isFolder: false },
        { name: "photo2.jpg", isFolder: false },
      ],
    },
    {
      name: "notes.txt",
      isFolder: false,
    },
  ],
};

export default fileSystem;
