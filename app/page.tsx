'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function Home() {
  const [workouts, setWorkouts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadWorkouts() {
      const { data, error } = await supabase.from('workouts').select('*')
      if (error) {
        console.error('Supabase error:', error)
      } else {
        setWorkouts(data || [])
      }
      setLoading(false)
    }

    loadWorkouts()
  }, [])

  if (loading) return <p className="p-4 text-gray-500">Loading workouts…</p>

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">Workouts</h1>
      {workouts.length === 0 ? (
        <p>No workouts found. Add one in Supabase to test.</p>
      ) : (
        <ul className="space-y-2">
          {workouts.map((w) => (
            <li key={w.id} className="border rounded p-2">
              <strong>{w.name}</strong> – {w.type}
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
