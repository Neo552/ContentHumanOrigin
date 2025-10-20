import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export async function getMarkdownContent(folder: string, filename: string) {
  const filePath = path.join(process.cwd(), 'content', folder, `${filename}.md`);

  try {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      frontmatter: data,
      content,
    };
  } catch (error) {
    console.error(`Error reading markdown file: ${filePath}`, error);
    return {
      frontmatter: {},
      content: '',
    };
  }
}
