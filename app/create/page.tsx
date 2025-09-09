        "use client";

        import { useState } from 'react';
        import { useRouter } from 'next/navigation';
        import { Prompt, Project } from '../../lib/types';

        export default function CreateProjectPage() {
          const router = useRouter();
          const [projectName, setProjectName] = useState('');
          const [prompts, setPrompts] = useState<Prompt[]>([{ id: Date.now(), text: '' }]);

          const addPrompt = () => {
            setPrompts([...prompts, { id: Date.now(), text: '' }]);
          };

          const deletePrompt = (idToDelete: number) => {
            setPrompts(prompts.filter(prompt => prompt.id !== idToDelete));
          };

          const handlePromptTextChange = (id: number, newText: string) => {
            setPrompts(prompts.map(prompt => (prompt.id === id ? { ...prompt, text: newText } : prompt)));
          };

          const saveProject = () => {
            if (!projectName.trim()) {
              alert('Please enter a project name.');
              return;
            }

            const newProject: Project = {
              id: Date.now(),
              name: projectName,
              status: 'Pending',
              prompts: prompts,
              images: {},
            };

            const existingProjects = JSON.parse(localStorage.getItem('projects') || '[]');
            localStorage.setItem('projects', JSON.stringify([...existingProjects, newProject]));
            router.push('/');
          };

          return (
            <main className="min-h-screen p-4 sm:p-8">
              <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md border border-slate-200">
                <h1 className="text-3xl font-bold text-slate-800 mb-6">Create a New Project</h1>
                
                <div className="mb-6">
                  <label htmlFor="projectName" className="block text-lg font-medium text-slate-700 mb-2">Project Name</label>
                  <input
                    type="text"
                    id="projectName"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="e.g., Summer Collection Photoshoot"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="mb-6">
                    <h2 className="text-lg font-medium text-slate-700 mb-3">Image Prompts</h2>
                    <div className="space-y-3">
                        {prompts.map((prompt, index) => (
                            <div key={prompt.id} className="flex items-center gap-2">
                                <span className="font-semibold text-slate-600 w-20">Image {index + 1}:</span>
                                <input
                                    type="text"
                                    value={prompt.text}
                                    onChange={(e) => handlePromptTextChange(prompt.id, e.target.value)}
                                    placeholder="A cat wearing a tiny hat"
                                    className="flex-grow px-3 py-2 border border-slate-300 rounded-lg"
                                />
                                <button onClick={() => deletePrompt(prompt.id)} className="text-red-500 hover:text-red-700 p-2 font-bold transition-colors">✕</button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-between items-center mt-8">
                  <button onClick={addPrompt} className="bg-slate-200 text-slate-800 font-semibold px-4 py-2 rounded-lg hover:bg-slate-300 transition-colors">
                    + Add Prompt
                  </button>
                  <button onClick={saveProject} className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md hover:bg-blue-700 transition-colors">
                    Save Project
                  </button>
                </div>
              </div>
            </main>
          );
        }
        
