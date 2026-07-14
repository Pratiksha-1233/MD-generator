import { Plus, Trash2 } from "lucide-react";
import { useGeneratorStore } from "@/app/config";

const AgentPromptGuide = () => {

  const agentPromptGuide = useGeneratorStore(
    (s) => s.design.agentPromptGuide
  );

  const updateDesign = useGeneratorStore(
    (s) => s.updateDesign
  );


  const instructions = agentPromptGuide[0].instructions;


  const updateInstructions = (index:number, value:string) => {
    updateDesign({
      agentPromptGuide:[
        {
          instructions:
            instructions.map((item,i)=>
              i===index ? value : item
            )
        }
      ]
    });
  };


  const addInstruction = () => {
    updateDesign({
      agentPromptGuide:[
        {
          instructions:[
            ...instructions,
            ""
          ]
        }
      ]
    });
  };


  const deleteInstruction = (index:number) => {
    updateDesign({
      agentPromptGuide:[
        {
          instructions:
            instructions.filter(
              (_,i)=>i!==index
            )
        }
      ]
    });
  };


  return (
    <div className="w-full max-w-4xl">

      <label className="mb-3 block text-lg font-medium">
        Agent Prompt Guide
      </label>


      <div className="rounded-lg border border-gray-700 p-4">


        <label className="mb-3 block font-medium">
          AI Instructions
        </label>


        {instructions.map((item,index)=>(
          <div
            key={index}
            className="mb-3 flex gap-3"
          >

            <input
              value={item}
              placeholder="Follow typography hierarchy"
              onChange={(e)=>
                updateInstructions(
                  index,
                  e.target.value
                )
              }
              className="flex-1 rounded border px-3 py-2 text-sm"
            />


            <button
              type="button"
              onClick={()=>
                deleteInstruction(index)
              }
              className="rounded p-2 text-gray-500 hover:text-red-500"
            >
              <Trash2 size={16}/>
            </button>

          </div>
        ))}


        <button
          type="button"
          onClick={addInstruction}
          className="flex items-center gap-2 rounded border px-3 py-2 text-sm"
        >
          <Plus size={16}/>
          Add Instruction
        </button>


      </div>

    </div>
  );
};

export default AgentPromptGuide;