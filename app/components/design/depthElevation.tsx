import { BorderRadius, ElevationLevel, useGeneratorStore } from '@/app/config';
import { Plus, Trash2 } from 'lucide-react';
import React from 'react'

const DepthElevation = () => {
  const elevationLevels = useGeneratorStore((s) => s.design.elevationLevels);
  const updateDesign = useGeneratorStore((s) => s.updateDesign);

  const updateElevationLevels = (
  updater: (levels: ElevationLevel[]) => ElevationLevel[]
) => {
  updateDesign({
    elevationLevels: updater(elevationLevels),
  });
};

const addLevel = () => {
  updateElevationLevels((prev) => [
    ...prev,
    {
      level: "",
      usage: "",
    },
  ]);
};

const deleteLevel = (index: number) => {
  if (elevationLevels.length === 1) return;

  updateElevationLevels((prev) =>
    prev.filter((_, i) => i !== index)
  );
};

const borderRadius = useGeneratorStore(
  (s) => s.design.borderRadius
);

const updateBorderRadius = (
  updater: (radius: BorderRadius[]) => BorderRadius[]
) => {
  updateDesign({
    borderRadius: updater(borderRadius),
  });
};

 return (
  <div className="w-full max-w-4xl rounded-lg border border-gray-700 p-4">
    <label className="mb-2 block text-lg font-medium">
      Depth & Elevation
    </label>

    <div className="rounded-lg border border-gray-700 p-4">
      <label className="mb-4 block font-medium">
        Elevation Levels
      </label>

      {elevationLevels.map((item, index) => (
        <div
          key={index}
          className="mb-4 flex items-center gap-3"
        >
          <input
            type="text"
            value={item.level}
            placeholder="1"
            onChange={(e) => {
              updateElevationLevels((prev) =>
                prev.map((level, i) =>
                  i === index
                    ? {
                        ...level,
                        level: e.target.value,
                      }
                    : level
                )
              );
            }}
            className="w-32 rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="text"
            value={item.usage}
            placeholder="Subtle surfaces"
            onChange={(e) => {
              updateElevationLevels((prev) =>
                prev.map((level, i) =>
                  i === index
                    ? {
                        ...level,
                        usage: e.target.value,
                      }
                    : level
                )
              );
            }}
            className="flex-1 rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {elevationLevels.length > 1 && (
            <button
              type="button"
              onClick={() => deleteLevel(index)}
              className="rounded p-2 text-gray-500 hover:bg-red-100 hover:text-red-500"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={addLevel}
        className="mt-2 flex items-center gap-2 rounded border px-3 py-2 text-sm hover:bg-gray-400 active:bg-green-500 active:text-white"
      >
        <Plus size={16} />
        Add Level
      </button>
    </div>

    {/* Border Radius */}
    <div className="mt-8 rounded-lg border border-gray-700 p-4">
      <label className="mb-3 block font-medium">
        Border Radius
      </label>

      {borderRadius.map((item, index) => (
        <div
          key={index}
          className="mb-3 flex items-center gap-3"
        >
          <input
            type="text"
            value={item.token}
            placeholder="Small"
            onChange={(e) => {
              updateBorderRadius((prev) =>
                prev.map((radius, i) =>
                  i === index
                    ? {
                        ...radius,
                        token: e.target.value,
                      }
                    : radius
                )
              );
            }}
            className="w-40 rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="text"
            value={item.value}
            placeholder="2px"
            onChange={(e) => {
              updateBorderRadius((prev) =>
                prev.map((radius, i) =>
                  i === index
                    ? {
                        ...radius,
                        value: e.target.value,
                      }
                    : radius
                )
              );
            }}
            className="flex-1 rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {borderRadius.length > 1 && (
            <button
              type="button"
              onClick={() =>
                updateBorderRadius((prev) =>
                  prev.filter((_, i) => i !== index)
                )
              }
              className="rounded p-2 text-gray-500 hover:bg-red-100 hover:text-red-500"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={() =>
          updateBorderRadius((prev) => [
            ...prev,
            {
              token: "",
              value: "",
            },
          ])
        }
        className="mt-2 flex items-center gap-2 rounded border px-3 py-2 text-sm hover:bg-gray-400 active:bg-green-500 active:text-white"
      >
        <Plus size={16} />
        Add Border Radius
      </button>
    </div>
  </div>
);
}

export default DepthElevation;
