import { Plus, Trash2 } from "lucide-react";
import { ResponsiveBehavior as ResponsiveType, useGeneratorStore } from "@/app/config";

const ResponsiveBehavior = () => {
  const responsiveBehavior = useGeneratorStore(
    (s) => s.design.responsiveBehavior
  );

  const updateDesign = useGeneratorStore(
    (s) => s.updateDesign
  );

  const responsive = responsiveBehavior[0];


  const updateResponsive = (
    data: Partial<ResponsiveType>
  ) => {
    updateDesign({
      responsiveBehavior: [
        {
          ...responsive,
          ...data,
        },
      ],
    });
  };


  const addBreakpoint = () => {
    updateResponsive({
      breakpoints: [
        ...responsive.breakpoints,
        {
          device: "",
          width: "",
        },
      ],
    });
  };


  const deleteBreakpoint = (index: number) => {
    updateResponsive({
      breakpoints: responsive.breakpoints.filter(
        (_, i) => i !== index
      ),
    });
  };


  const addRule = () => {
    updateResponsive({
      rules: [
        ...responsive.rules,
        "",
      ],
    });
  };


  const deleteRule = (index: number) => {
    updateResponsive({
      rules: responsive.rules.filter(
        (_, i) => i !== index
      ),
    });
  };


  const addStrategy = () => {
    updateResponsive({
      collapsingStrategy: [
        ...responsive.collapsingStrategy,
        "",
      ],
    });
  };


  const deleteStrategy = (index: number) => {
    updateResponsive({
      collapsingStrategy:
        responsive.collapsingStrategy.filter(
          (_, i) => i !== index
        ),
    });
  };


  return (
    <div className="w-full max-w-4xl">

      <label className="mb-3 block text-lg font-medium">
        Responsive Behavior
      </label>


      <div className="rounded-lg border border-gray-700 p-4">


        {/* Breakpoints */}
        <div className="mb-8">
          <label className="mb-3 block font-medium">
            Breakpoints
          </label>


          {responsive.breakpoints.map((item, index) => (
            <div
              key={index}
              className="mb-3 flex gap-3"
            >

              <input
                value={item.device}
                placeholder="Mobile"
                onChange={(e) =>
                  updateResponsive({
                    breakpoints:
                      responsive.breakpoints.map((bp, i) =>
                        i === index
                          ? {
                              ...bp,
                              device: e.target.value,
                            }
                          : bp
                      ),
                  })
                }
                className="w-40 rounded border px-3 py-2 text-sm"
              />


              <input
                value={item.width}
                placeholder="< 768px"
                onChange={(e) =>
                  updateResponsive({
                    breakpoints:
                      responsive.breakpoints.map((bp, i) =>
                        i === index
                          ? {
                              ...bp,
                              width: e.target.value,
                            }
                          : bp
                      ),
                  })
                }
                className="flex-1 rounded border px-3 py-2 text-sm"
              />


              <button
                type="button"
                onClick={() => deleteBreakpoint(index)}
                className="rounded p-2 text-gray-500 hover:text-red-500"
              >
                <Trash2 size={16}/>
              </button>

            </div>
          ))}


          <button
            type="button"
            onClick={addBreakpoint}
            className="flex items-center gap-2 rounded border px-3 py-2 text-sm"
          >
            <Plus size={16}/>
            Add Breakpoint
          </button>

        </div>



        {/* Rules */}
        <div className="mb-8">

          <label className="mb-3 block font-medium">
            Rules
          </label>


          {responsive.rules.map((rule,index)=>(
            <div
              key={index}
              className="mb-2 flex gap-2"
            >

              <input
                value={rule}
                placeholder="Mobile-first"
                onChange={(e)=>
                  updateResponsive({
                    rules:
                      responsive.rules.map((item,i)=>
                        i===index
                        ? e.target.value
                        : item
                      )
                  })
                }
                className="flex-1 rounded border px-3 py-2 text-sm"
              />


              <button
                type="button"
                onClick={()=>deleteRule(index)}
                className="rounded p-2 text-gray-500 hover:text-red-500"
              >
                <Trash2 size={16}/>
              </button>

            </div>
          ))}


          <button
            type="button"
            onClick={addRule}
            className="flex items-center gap-2 rounded border px-3 py-2 text-sm"
          >
            <Plus size={16}/>
            Add Rule
          </button>

        </div>




        {/* Collapsing Strategy */}
        <div>

          <label className="mb-3 block font-medium">
            Collapsing Strategy
          </label>


          {responsive.collapsingStrategy.map(
            (strategy,index)=>(
            <div
              key={index}
              className="mb-2 flex gap-2"
            >

              <input
                value={strategy}
                placeholder="Navigation → Hamburger Menu"
                onChange={(e)=>
                  updateResponsive({
                    collapsingStrategy:
                      responsive.collapsingStrategy.map(
                        (item,i)=>
                          i===index
                          ? e.target.value
                          : item
                      )
                  })
                }
                className="flex-1 rounded border px-3 py-2 text-sm"
              />


              <button
                type="button"
                onClick={()=>deleteStrategy(index)}
                className="rounded p-2 text-gray-500 hover:text-red-500"
              >
                <Trash2 size={16}/>
              </button>

            </div>
          ))}


          <button
            type="button"
            onClick={addStrategy}
            className="flex items-center gap-2 rounded border px-3 py-2 text-sm"
          >
            <Plus size={16}/>
            Add Strategy
          </button>

        </div>


      </div>

    </div>
  );
};

export default ResponsiveBehavior;