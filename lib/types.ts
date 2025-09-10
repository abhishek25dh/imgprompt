        export interface Prompt {
          id: string;
          text: string;
        }
        
        export interface Project {
          id: string;
          name: string;
          status: 'Pending' | 'Completed';
          prompts: Prompt[];
          images: { [promptId: number]: string };
        }
        
