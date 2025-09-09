        "use client";

        import { useState, useEffect } from 'react';
        import Link from 'next/link';
        import { Project } from './../lib/types';
        import JSZip from 'jszip';
        import { saveAs } from 'file-saver';

        export default function HomePage() {
          const [projects, setProjects] = useState<Project[]>([]);
          const [isLoading, setIsLoading] = useState(true);

          useEffect(() => {
            const savedProjects = localStorage.getItem('projects');
            if (savedProjects) {
              setProjects(JSON.parse(savedProjects));
            }
            setIsLoading(false);
          }, []);

          const downloadProject = (project: Project) => {
            const zip = new JSZip();
            let imageCount = 0;

            const getPromptText = (promptId: number) => {
                return project.prompts.find(p => p.id === promptId)?.text || `image_${promptId}`;
            }

            Object.keys(project.images).forEach(promptId => {
              const base64String = project.images[Number(promptId)];
              if (base64String) {
                imageCount++;
                const pureBase64 = base64String.substring(base64String.indexOf(',') + 1);
                const promptText = getPromptText(Number(promptId));
                const filename = promptText.replace(/[^a-z0-9]/gi, '_').toLowerCase();
                zip.file(`${filename || `image_${promptId}`}.png`, pureBase64, { base64: true });
              }
            });

            if (imageCount === 0) {
              alert("No images to download for this project.");
              return;
            }

            zip.generateAsync({ type: 'blob' }).then(content => {
              saveAs(content, `${project.name.replace(/\s+/g, '_')}.zip`);
            });
          };

          if (isLoading) {
            return <div className="p-8 text-center text-slate-500">Loading...</div>;
          }

          return (
            <main className="min-h-screen p-4 sm:p-8">
              <div className="max-w-4xl mx-auto">
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
                  <h1 className="text-4xl font-bold text-slate-800 tracking-tight">My Projects</h1>
                  <Link href="/create" className="mt-4 sm:mt-0 bg-blue-600 text-white font-semibold px-5 py-2 rounded-lg shadow-md hover:bg-blue-700 transition-all duration-200 transform hover:scale-105">
                    + Create New Project
                  </Link>
                </header>

                <div className="space-y-4">
                  {projects.length > 0 ? (
                    projects.map(project => (
                      <div key={project.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <h2 className="text-xl font-semibold text-slate-900">{project.name}</h2>
                          <span className={`mt-1 inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${project.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                            {project.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                          {project.status === 'Pending' ? (
                            <Link href={`/project/${project.id}`} className="w-full sm:w-auto text-center bg-slate-700 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors text-sm font-medium">
                              Open Project
                            </Link>
                          ) : (
                            <button onClick={() => downloadProject(project)} className="w-full sm:w-auto text-center bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
                              Download ZIP
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-16 px-6 bg-white rounded-xl shadow-sm border border-slate-200">
                      <h3 className="text-xl font-semibold text-slate-600">No Projects Yet!</h3>
                      <p className="text-slate-500 mt-2">Click "Create New Project" to get started.</p>
                    </div>
                  )}
                </div>
              </div>
            </main>
          );
        }
        
