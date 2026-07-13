import {
  GridSystem,
  LayoutPhilosophy,
  SpacingScale,
  useGeneratorStore,
} from "@/app/config";
import { Plus, Trash2 } from "lucide-react";

const LayoutPrinciples = () => {
  const gridSystems = useGeneratorStore((s) => s.design.gridSystems);
  const spacingScales = useGeneratorStore((s) => s.design.spacingScales);
  const layoutPhilosophies = useGeneratorStore(
    (s) => s.design.layoutPhilosophies,
  );

  const updateDesign = useGeneratorStore((s) => s.updateDesign);

  const updateGridSystems = (updater: (grid: GridSystem[]) => GridSystem[]) => {
    updateDesign({
      gridSystems: updater(gridSystems),
    });
  };

  const updateSpacingScales = (
    updater: (spacing: SpacingScale[]) => SpacingScale[],
  ) => {
    updateDesign({
      spacingScales: updater(spacingScales),
    });
  };

  const updateLayoutPhilosophies = (
    updater: (philosophy: LayoutPhilosophy[]) => LayoutPhilosophy[],
  ) => {
    updateDesign({
      layoutPhilosophies: updater(layoutPhilosophies),
    });
  };

  const addGrid = () => {
    updateGridSystems((prev) => [
      ...prev,
      {
        columns: "",
      },
    ]);
  };

  const deleteGrid = (gridIndex: number) => {
    if (gridSystems.length === 1) return;

    updateGridSystems((prev) => prev.filter((_, i) => i !== gridIndex));
  };

  const addSpacing = () => {
    updateSpacingScales((prev) => [
      ...prev,
      {
        token: "",
        value: "",
      },
    ]);
  };

  const deleteSpacing = (spacingIndex: number) => {
    if (spacingScales.length === 1) return;

    updateSpacingScales((prev) => prev.filter((_, i) => i !== spacingIndex));
  };

  const addPhilosophy = () => {
    updateLayoutPhilosophies((prev) => [
      ...prev,
      {
        points: [""],
      },
    ]);
  };

  const deletePhilosophy = (philosophyIndex: number) => {
    if (layoutPhilosophies.length === 1) return;

    updateLayoutPhilosophies((prev) =>
      prev.filter((_, i) => i !== philosophyIndex),
    );
  };

  const addPoint = (philosophyIndex: number) => {
    updateLayoutPhilosophies((prev) =>
      prev.map((item, i) =>
        i === philosophyIndex
          ? {
              ...item,
              points: [...item.points, ""],
            }
          : item,
      ),
    );
  };

  const deletePoint = (philosophyIndex: number, pointIndex: number) => {
    updateLayoutPhilosophies((prev) =>
      prev.map((item, i) =>
        i === philosophyIndex
          ? {
              ...item,
              points: item.points.filter((_, j) => j !== pointIndex),
            }
          : item,
      ),
    );
  };

  return (
    <div className="w-full max-w-4xl">
      <label className="mb-2 block text-lg font-medium">
        Layout Principles
      </label>

      <div className="rounded-lg border border-gray-700 p-4">
        {/* Grid System */}
        <div className="mb-8">
          <label className="mb-3 block font-medium">Grid System</label>

          {gridSystems.map((grid, index) => (
            <div key={index} className="mb-4 flex items-center gap-3">
              <input
                type="text"
                value={grid.columns}
                placeholder="12-column layout"
                onChange={(e) => {
                  updateGridSystems((prev) =>
                    prev.map((item, i) =>
                      i === index
                        ? {
                            ...item,
                            columns: e.target.value,
                          }
                        : item,
                    ),
                  );
                }}
                className="flex-1 rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              {gridSystems.length > 1 && (
                <button
                  type="button"
                  onClick={() => deleteGrid(index)}
                  className="rounded p-2 text-gray-500 hover:bg-red-100 hover:text-red-500"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={addGrid}
            className="mt-2 flex items-center gap-2 rounded border px-3 py-2 text-sm hover:bg-gray-400 active:bg-green-500 active:text-white"
          >
            <Plus size={16} />
            Add Grid
          </button>
        </div>

        {/* Spacing Scale */}
        <div className="mb-8 rounded-lg border border-gray-700 p-4">
          <label className="mb-3 block font-medium">Spacing Scale</label>

          {spacingScales.map((space, index) => (
            <div key={index} className="mb-3 flex items-center gap-3">
              <input
                type="text"
                value={space.token}
                placeholder="XS"
                onChange={(e) => {
                  updateSpacingScales((prev) =>
                    prev.map((item, i) =>
                      i === index
                        ? {
                            ...item,
                            token: e.target.value,
                          }
                        : item,
                    ),
                  );
                }}
                className="w-40 rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                type="text"
                value={space.value}
                placeholder="4px"
                onChange={(e) => {
                  updateSpacingScales((prev) =>
                    prev.map((item, i) =>
                      i === index
                        ? {
                            ...item,
                            value: e.target.value,
                          }
                        : item,
                    ),
                  );
                }}
                className="flex-1 rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              {spacingScales.length > 1 && (
                <button
                  type="button"
                  onClick={() => deleteSpacing(index)}
                  className="rounded p-2 text-gray-500 hover:bg-red-100 hover:text-red-500"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={addSpacing}
            className="mt-2 flex items-center gap-2 rounded border px-3 py-2 text-sm hover:bg-gray-400 active:bg-green-500 active:text-white"
          >
            <Plus size={16} />
            Add Spacing
          </button>
        </div>

        {/* Layout Philosophy */}
        <div>
          <label className="mb-3 block font-medium">Layout Philosophy</label>

          {layoutPhilosophies.map((item, philosophyIndex) => (
            <div key={philosophyIndex} className="mb-5">
              {item.points.map((point, pointIndex) => (
                <div key={pointIndex} className="mb-2 flex items-center gap-2">
                  <input
                    type="text"
                    value={point}
                    placeholder="Consistent whitespace"
                    onChange={(e) => {
                      updateLayoutPhilosophies((prev) =>
                        prev.map((p, i) =>
                          i === philosophyIndex
                            ? {
                                ...p,
                                points: p.points.map((value, j) =>
                                  j === pointIndex ? e.target.value : value,
                                ),
                              }
                            : p,
                        ),
                      );
                    }}
                    className="flex-1 rounded border px-3 py-2 text-sm"
                  />

                  {item.points.length > 1 && (
                    <button
                      type="button"
                      onClick={() => deletePoint(philosophyIndex, pointIndex)}
                      className="rounded p-2 text-gray-500 hover:bg-red-100 hover:text-red-500"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}

              <button
                type="button"
                onClick={() => addPoint(philosophyIndex)}
                className="mt-2 rounded border px-3 py-2 text-sm"
              >
                <Plus size={16} className="inline mr-2" />
                Add Point
              </button>

              {/* {layoutPhilosophies.length > 1 && (
                <button
                  type="button"
                  onClick={() => deletePhilosophy(philosophyIndex)}
                  className="ml-3 rounded border px-3 py-2 text-sm text-red-500"
                >
                  Delete Philosophy
                </button>
              )} */}
            </div>
          ))}

          {/* <button
            type="button"
            onClick={addPhilosophy}
            className="mt-2 flex items-center gap-2 rounded border px-3 py-2 text-sm hover:bg-gray-400 active:bg-green-500 active:text-white"
          >
            <Plus size={16} />
            Add Philosophy
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default LayoutPrinciples;
