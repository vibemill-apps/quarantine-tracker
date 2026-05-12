"use client";

import { useState } from 'react';
import StatCard from '@/lib/components/StatCard';
import Timeline from '@/lib/components/Timeline';
import { statCards, passengerRecords, timelineEvents, newsSource } from '@/lib/data';

type ViewMode = 'overview' | 'timeline';

export default function Dashboard() {
  const [viewMode, setViewMode] = useState<ViewMode>('overview');
  const [sortField, setSortField] = useState<'status' | 'daysInFacility' | 'location'>('status');
  const [sortAsc, setSortAsc] = useState(true);

  const sortedRecords = [...passengerRecords].sort((a, b) => {
    const aVal = a[sortField];
    const bVal = b[sortField];
    if (typeof aVal === 'string') {
      return sortAsc ? aVal.localeCompare(bVal as string) : (bVal as string).localeCompare(aVal);
    }
    return sortAsc ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
  });

  const toggleSort = (field: typeof sortField) => {
    if (field === sortField) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Hantavirus Cruise Outbreak Tracker</h1>
        <div className="flex items-center gap-2 mt-1">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
            Active Event
          </span>
          <p className="text-sm text-gray-500">Last updated: May 11, 2026</p>
        </div>
      </div>

      {/* View Switcher */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setViewMode('overview')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${viewMode === 'overview' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border'}`}
        >
          Overview
        </button>
        <button
          onClick={() => setViewMode('timeline')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${viewMode === 'timeline' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border'}`}
        >
          Timeline
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((card) => (
          <StatCard key={card.id} card={card} />
        ))}
      </div>

      {/* News Summary */}
      <div className="bg-white rounded-lg border p-4 mb-6">
        <h2 className="text-sm font-semibold text-gray-800">{newsSource.headline}</h2>
        <p className="text-sm text-gray-600 mt-1">{newsSource.summary}</p>
        <a href={newsSource.url} className="text-xs text-blue-600 hover:underline mt-2 inline-block" target="_blank" rel="noopener noreferrer">
          Source: NPR
        </a>
      </div>

      {/* Secondary Section */}
      {viewMode === 'overview' && (
        <div className="bg-white rounded-lg border p-4">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold text-slate-900">Passenger Records</h2>
            <div className="flex gap-2 text-xs">
              <button onClick={() => toggleSort('status')} className={`px-2 py-1 rounded ${sortField === 'status' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}>
                Status {sortField === 'status' && (sortAsc ? '↑' : '↓')}
              </button>
              <button onClick={() => toggleSort('location')} className={`px-2 py-1 rounded ${sortField === 'location' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}>
                Location {sortField === 'location' && (sortAsc ? '↑' : '↓')}
              </button>
              <button onClick={() => toggleSort('daysInFacility')} className={`px-2 py-1 rounded ${sortField === 'daysInFacility' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}>
                Days {sortField === 'daysInFacility' && (sortAsc ? '↑' : '↓')}
              </button>
            </div>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-gray-500">
                <th className="pb-2 font-medium">ID</th>
                <th className="pb-2 font-medium">Status</th>
                <th className="pb-2 font-medium">Location</th>
                <th className="pb-2 font-medium">Days</th>
                <th className="pb-2 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody>
              {sortedRecords.map((record) => (
                <tr key={record.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="py-2">{record.id}</td>
                  <td className="py-2">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                      record.status === 'quarantine' ? 'bg-emerald-100 text-emerald-800' :
                      record.status === 'biocontainment' ? 'bg-amber-100 text-amber-800' :
                      'bg-rose-100 text-rose-800'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="py-2">{record.location}</td>
                  <td className="py-2">{record.daysInFacility}</td>
                  <td className="py-2 text-gray-500">{record.notes || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {viewMode === 'timeline' && (
        <div className="bg-white rounded-lg border p-4">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Event Timeline</h2>
          <Timeline events={timelineEvents} />
        </div>
      )}
    </main>
  );
}
// works
