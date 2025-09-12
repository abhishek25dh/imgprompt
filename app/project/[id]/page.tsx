"use client";

import { useState, useEffect, ChangeEvent } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Project } from '../../../lib/types';
import Link from 'next/link';
import { db } from '../../../lib/firebase';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';

export default function ProjectPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const docRef = doc(db, "projects", id);
      const unsubscribe = onSnapshot(docRef, (docSnap) => {
        if (docSnap.exists()) {
          setProject({ ...docSnap.data(), id: docSnap.id } as Project);
        } else {
          console.log("No such document!");
          setProject(null);
        }
        setIsLoading(false);
      });
      // Clean up the listener when the component unmounts
      return () => unsubscribe();
    }
  }, [id]);
  
  const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>, promptId: number) => {
    const file = event.target.files?.[0];
    if (!file || !project) return;
  
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      const docRef = doc(db, "projects", id);
      
      // THIS IS THE CRUCIAL FIX:
      // This line creates the correct path to update the specific image
      // inside the 'images' map in your Firestore document.
      const fieldToUpdate = `images.${promptId}`;
      
      try {
        // This command sends the update to the database.
        await updateDoc(docRef, {
          [fieldToUpdate]: base64String
        });
      } catch (error) {
        console.error("Error saving image:", error);
        alert("Failed to save the image. Please try again.");
      }
    };
    reader.readAsDataURL(file);
  };

  const markAsComplete = async () => {
    if (!project) return;
    const docRef = doc(db, "projects", id);
    await updateDoc(docRef, {
      status: 'Completed'
    });
    router.push('/');
  };

  if (isLoading) return <div className="p-8">Loading project from the cloud...</div>;
  if (!project) return <div className="p-8">Project not found.</div>;

  return (
    <main className="min-h-screen p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
            <Link href="/" className="text-blue-600 hover:underline mb-4 block">&larr; Back to Dashboard</Link>
            <h1 className="text-3xl font-bold text-slate-800">{project.name}</h1>
            <p className="text-slate-500 mt-1">Upload an image for each prompt below.</p>
        </header>

        <div className="space-y-6 bg-white p-8 rounded-xl shadow-md border border-slate-200">
          {project.prompts.map(prompt => (
            <div key={prompt.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 border-b border-slate-200 last:border-b-0">
                <div className="flex-grow">
                    <p className="font-semibold text-slate-800">{prompt.text || <span className="text-slate-400 italic">No prompt text</span>}</p>
                </div>
                <div className="flex items-center gap-4">
                    {/* Check if images exist and if the specific prompt image exists */}
                    {project.images && project.images[prompt.id] && (
                        <img src={project.images[prompt.id]} alt="Preview" className="w-20 h-20 object-cover rounded-lg"/>
                    )}
                    <label className="cursor-pointer bg-slate-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors">
                        Upload Image
                        {/* We use Number(prompt.id) to ensure the key is a number */}
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, Number(prompt.id))} />
                    </label>
                </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
            <button onClick={markAsComplete} className="bg-green-600 text-white font-bold px-8 py-3 rounded-lg shadow-lg hover:bg-green-700 transition-transform hover:scale-105">
                Mark Project as Complete
            </button>
        </div>
      </div>
    </main>
  );
}

