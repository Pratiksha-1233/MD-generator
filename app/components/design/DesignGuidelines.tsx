import { useGeneratorStore } from "@/app/config";
import { Plus, Trash2 } from "lucide-react";

const DesignGuidelines = () => {
  const designGuidelines = useGeneratorStore(
    (s) => s.design.designGuidelines
  );

  const updateDesign = useGeneratorStore(
    (s) => s.updateDesign
  );


  const updateDoPoints = (index: number, value: string) => {
    updateDesign({
      designGuidelines: designGuidelines.map((item, i) =>
        i === 0
          ? {
              ...item,
              doPoints: item.doPoints.map((point, j) =>
                j === index ? value : point
              ),
            }
          : item
      ),
    });
  };


  const updateDontPoints = (index: number, value: string) => {
    updateDesign({
      designGuidelines: designGuidelines.map((item, i) =>
        i === 0
          ? {
              ...item,
              dontPoints: item.dontPoints.map((point, j) =>
                j === index ? value : point
              ),
            }
          : item
      ),
    });
  };


  const addDo = () => {
    updateDesign({
      designGuidelines: [
        {
          ...designGuidelines[0],
          doPoints: [
            ...designGuidelines[0].doPoints,
            "",
          ],
        },
      ],
    });
  };


  const addDont = () => {
    updateDesign({
      designGuidelines: [
        {
          ...designGuidelines[0],
          dontPoints: [
            ...designGuidelines[0].dontPoints,
            "",
          ],
        },
      ],
    });
  };


  const deleteDo = (index:number) => {
    updateDesign({
      designGuidelines:[
        {
          ...designGuidelines[0],
          doPoints:
            designGuidelines[0].doPoints.filter(
              (_,i)=>i!==index
            )
        }
      ]
    })
  }


  const deleteDont = (index:number) => {
    updateDesign({
      designGuidelines:[
        {
          ...designGuidelines[0],
          dontPoints:
            designGuidelines[0].dontPoints.filter(
              (_,i)=>i!==index
            )
        }
      ]
    })
  }


  return (
    <div className="w-full max-w-4xl">

      <label className="mb-3 block text-lg font-medium">
        Do's and Don'ts
      </label>


      <div className="rounded-lg border border-gray-700 p-4">

        {/* Do */}
        <div className="mb-8">
          <label className="mb-3 block font-medium">
            Do
          </label>

          {designGuidelines[0].doPoints.map(
            (point,index)=>(
            <div 
              key={index}
              className="mb-2 flex gap-2"
            >

              <input
                value={point}
                onChange={(e)=>
                  updateDoPoints(
                    index,
                    e.target.value
                  )
                }
                className="flex-1 rounded border px-3 py-2 text-sm"
              />

              <button
                onClick={()=>deleteDo(index)}
                className="rounded p-2 text-gray-500 hover:text-red-500"
              >
                <Trash2 size={16}/>
              </button>

            </div>
          ))}


          <button
            onClick={addDo}
            className="flex items-center gap-2 rounded border px-3 py-2 text-sm"
          >
            <Plus size={16}/>
            Add Do
          </button>

        </div>



        {/* Don't */}
        <div>
          <label className="mb-3 block font-medium">
            Don't
          </label>


          {designGuidelines[0].dontPoints.map(
            (point,index)=>(
            <div 
              key={index}
              className="mb-2 flex gap-2"
            >

              <input
                value={point}
                onChange={(e)=>
                  updateDontPoints(
                    index,
                    e.target.value
                  )
                }
                className="flex-1 rounded border px-3 py-2 text-sm"
              />

              <button
                onClick={()=>deleteDont(index)}
                className="rounded p-2 text-gray-500 hover:text-red-500"
              >
                <Trash2 size={16}/>
              </button>

            </div>
          ))}


          <button
            onClick={addDont}
            className="flex items-center gap-2 rounded border px-3 py-2 text-sm"
          >
            <Plus size={16}/>
            Add Don't
          </button>

        </div>

      </div>

    </div>
  );
};

export default DesignGuidelines;