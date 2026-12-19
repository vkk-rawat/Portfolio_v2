const config = {
  title: "Vivek Rawat | AI Full Stack Developer",

  description: {
    long: "Explore the portfolio of Vivek Rawat, an AI Full Stack Developer specializing in machine learning, deep learning, LLM post-training, and Generative AI. Discover projects involving Vision Transformers, GPT-2, Vision-Language Models, LaTeX OCR, and Retrieval-Augmented Generation. Experienced in LLM evaluation, dataset curation, model fine-tuning, and AI engineering workflows. Passionate about building intelligent systems and applying AI to real-world problems.",

    short:
      "Vivek Rawat is an AI Full Stack Developer specializing in machine learning, LLM post-training, Generative AI, RAG systems, and Vision-Language Models.",
  },

  keywords: [
    "Vivek Rawat",
    "AI Full Stack Developer",
    "Full Stack Developer",
    "Machine Learning Engineer",
    "Artificial Intelligence",
    "Deep Learning",
    "LLM Post-Training",
    "Generative AI",
    "Large Language Models",
    "LLM Fine-Tuning",
    "Prompt Engineering",
    "Hugging Face",
    "Transformers",
    "Vision-Language Models",
    "BERT",
    "CNN",
    "RAG",
    "Retrieval-Augmented Generation",
    "LlamaIndex",
    "Vector Embeddings",
    "Semantic Search",
    "Python",
    "SQL",
    "Pandas",
    "NumPy",
    "Vision Transformer",
    "GPT-2",
    "Image Captioning",
    "LaTeX OCR",
    "GitHub RAG",
    "AI Research",
    "Ethara.ai",
  ],

  author: "Vivek Rawat",

  email: "vivekrawat5999@gmail.com",

  // no trailing slash: paths are appended as `${site}/...`
  site: "https://vivekrawat.me",

  // GitHub information
  githubUsername: "vkk-rawat",
  githubRepo: "",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },

  social: {
    // Add verified social profile URLs
    twitter: "https://x.com/its_vicky2603",
    linkedin: "https://www.linkedin.com/in/vivek-rawat-8ba714260/",
    instagram: "https://www.instagram.com/rawat_vivek01",
    github: "https://github.com/vkk-rawat",
  },
};

export { config };
