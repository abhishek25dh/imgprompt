        "use client";

        import { useState, useEffect, ChangeEvent } from 'react';
        import { useParams, useRouter } from 'next/navigation';
        import { Project } from '../../../lib/types';
        import Link from 'next/link';

        export default function ProjectPage() {
          const router = useRouter();
          const params = useParams();
          const { id } = params;
          
          const [project, setProject] = useState<Project | null>(null);
          const [isLoading, setIsLoading] = useState(true);

          useEffect(() => {
            if (id) {
              const savedProjects: Project[] = JSON.parse(localStorage.getItem('projects') || '[]');
              const currentProject = savedProjects.find(p => p.id.toString() === id);
              if (currentProject) {
                setProject(currentProject);
              }
              setIsLoading(false);
            }
          }, [id]);
          
          const handleImageUpload = (event: ChangeEvent<HTMLInputElement>, promptId: number) => {
            const file = event.target.files?.[0];
            if (!file || !project) return;
          
            const reader = new FileReader();
            reader.onloadend = () => {
              const base64String = reader.result as string;
              
              const updatedProject = {
                ...project,
                images: {
                  ...project.images,
                  [promptId]: base64String,
                },
              };

              setProject(updatedProject);
              
              const savedProjects: Project[] = JSON.parse(localStorage.getItem('projects') || '[]');
              const updatedProjects = savedProjects.map(p => p.id === project.id ? updatedProject : p);
              localStorage.setItem('projects', JSON.stringify(updatedProjects));
            };
            reader.readAsDataURL(file);
          };

          const markAsComplete = () => {
            if (!project) return;
            
            const updatedProject = { ...project, status: 'Completed' as const };
            const savedProjects: Project[] = JSON.parse(localStorage.getItem('projects') || '[]');
            const updatedProjects = savedProjects.map(p => p.id === project.id ? updatedProject : p);
            localStorage.setItem('projects', JSON.stringify(updatedProjects));
            router.push('/');
          };

          if (isLoading) return <div className="p-8">Loading project...</div>;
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
                            {project.images[prompt.id] && (
                                <img src={project.images[prompt.id]} alt="Preview" className="w-20 h-20 object-cover rounded-lg"/>
                            )}
                            <label className="cursor-pointer bg-slate-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors">
                                Upload Image
                                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, prompt.id)} />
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
        
