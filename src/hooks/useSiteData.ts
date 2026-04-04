import React, { useEffect, useState } from 'react';
import { collection, onSnapshot, query, doc, where } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../components/AuthContext';

export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  published: boolean;
  createdAt: any;
  updatedAt: any;
  authorId: string;
  tags: string[];
  interactiveComponent?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  tags: string[];
  order: number;
}

export interface SiteSettings {
  siteName: string;
  bio: string;
  footerText: string;
  socialLinks: {
    github?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export const useSiteData = () => {
  const { isAdmin } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If not admin, only fetch published posts
    const postsRef = collection(db, 'posts');
    const qPosts = isAdmin ? query(postsRef) : query(postsRef, where('published', '==', true));
    
    const unsubPosts = onSnapshot(qPosts, (snapshot) => {
      setPosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post)));
    }, (error) => {
      console.error('Error fetching posts:', error);
      if (error.message.includes('permission')) {
        handleFirestoreError(error, OperationType.GET, 'posts');
      }
    });

    const qProjects = query(collection(db, 'projects'));
    const unsubProjects = onSnapshot(qProjects, (snapshot) => {
      setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project)));
    }, (error) => {
      console.error('Error fetching projects:', error);
      if (error.message.includes('permission')) {
        handleFirestoreError(error, OperationType.GET, 'projects');
      }
    });

    const unsubSettings = onSnapshot(doc(db, 'settings', 'global'), (doc) => {
      if (doc.exists()) {
        setSettings(doc.data() as SiteSettings);
      }
    }, (error) => {
      console.error('Error fetching settings:', error);
      if (error.message.includes('permission')) {
        handleFirestoreError(error, OperationType.GET, 'settings/global');
      }
    });

    setLoading(false);
    return () => {
      unsubPosts();
      unsubProjects();
      unsubSettings();
    };
  }, [isAdmin]);

  return { posts, projects, settings, loading };
};
