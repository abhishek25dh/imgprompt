        export interface Prompt {
          id: number;
          text: string;
        }
        
        export interface Project {
          id: number;
          name: string;
          status: 'Pending' | 'Completed';
          prompts: Prompt[];
          images: { [promptId: number]: string };
        }
        
