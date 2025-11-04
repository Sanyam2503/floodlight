import React from 'react';
import { GroundingSource, FloodlightActivity } from '../types';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import SourceLink from './SourceLink';

interface PlanDisplayProps {
  plan: FloodlightActivity[] | null;
  sources: GroundingSource[];
  isLoading: boolean;
  error: string | null;
}

const PlanDisplay: React.FC<PlanDisplayProps> = ({ plan, sources, isLoading, error }) => {
  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!plan || plan.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p className="mt-4 text-lg">Your generated plan will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-100 border-b-2 border-gray-700 pb-2 mb-4">
          Generated Floodlight Plan
        </h2>
        <div className="overflow-x-auto bg-gray-900/50 p-4 rounded-lg">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-800/50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Activity Group</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Activity Name</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Type</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Counting Method</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Description</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Suggested U-Variables</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {plan.map((activity, index) => (
                <tr key={index} className="hover:bg-gray-800/40 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-200">{activity.activityGroup}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{activity.activityName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{activity.tagType}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{activity.countingMethod}</td>
                  <td className="px-6 py-4 text-sm text-gray-300 max-w-xs whitespace-normal">{activity.description}</td>
                  <td className="px-6 py-4 text-sm text-gray-300">
                    {activity.uVariables && activity.uVariables.length > 0 ? (
                      <ul className="list-disc list-inside space-y-1">
                        {activity.uVariables.map(uVar => (
                          <li key={uVar.key}>
                            <strong className="font-semibold text-gray-200">{uVar.key}:</strong> {uVar.value}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-gray-500">None</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {sources.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold text-gray-200 border-b border-gray-700 pb-2 mb-4">
            Grounding Sources
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sources.map((source, index) => (
              <SourceLink key={index} source={source} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanDisplay;
