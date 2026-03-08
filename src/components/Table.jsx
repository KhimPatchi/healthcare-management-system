import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

const Table = ({ headers, data, onEdit, onDelete, renderRow }) => {
  return (
    <div className="w-full overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider">
                {header}
              </th>
            ))}
            {(onEdit || onDelete) && (
              <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider text-right">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.map((item, idx) => (
            <tr key={item.id || idx} className="hover:bg-slate-50 transition-colors">
              {renderRow(item)}
              {(onEdit || onDelete) && (
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end space-x-2">
                    {onEdit && (
                      <button 
                        onClick={() => onEdit(item)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    )}
                    {onDelete && (
                      <button 
                        onClick={() => onDelete(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
