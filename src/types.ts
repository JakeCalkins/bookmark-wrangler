export interface Bookmark {
  type: 'bookmark';
  url: string;
  title: string;
  description?: string;
  dateAdded?: number;
  lastModified?: number;
  icon?: string;
  tags?: string[];
  domain: string;
}

export interface Folder {
  type: 'folder';
  name: string;
  dateAdded?: number;
  lastModified?: number;
  children: BookmarkNode[];
}

export type BookmarkNode = Bookmark | Folder;

export interface BookmarkTree {
  type: 'root';
  children: BookmarkNode[];
  dateAdded?: number;
  lastModified?: number;
}

export interface ProcessingResult {
  valid: Bookmark[];
  rejects: Bookmark[];
  broken: Bookmark[];
}

export interface PreClassification {
  url: string;
  category: string;
  subcategories: string[];
}

export interface CategorizationStrategy {
  categorize(
    bookmarks: Bookmark[],
    onProgress?: (current: number, total: number) => void,
    preClassifications?: PreClassification[]
  ): BookmarkTree | Promise<BookmarkTree>;
}
