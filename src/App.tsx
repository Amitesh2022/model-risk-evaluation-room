import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import './forms.css'

type Evidence = { id: number; title: string; owner: string; status: 'Draft' | 'Review' | 'Approved'; priority: 'Low' | 'Medium' | 'High' }
const api = '/api/items'

async function readEvidence(): Promise<Evidence[]> {
  const response = await fetch(api)
  if (!response.ok) throw new Error('The evidence service is unavailable.')
  return response.json()
}

async function createEvidence(item: Omit<Evidence, 'id'>): Promise<Evidence> {
  const response = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(item) })
  if (!response.ok) throw new Error('The evidence could not be saved.')
  return response.json()
}

async function advanceEvidence(item: Evidence): Promise<Evidence> {
  const status = item.status === 'Draft' ? 'Review' : 'Approved'
  const response = await fetch(`${api}/${item.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...item, status }) })
  if (!response.ok) throw new Error('The evaluation could not be updated.')
  return response.json()
}

function Register() {
  const cache = useQueryClient()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const { data = [], isPending, error } = useQuery({ queryKey: ['evidence'], queryFn: readEvidence })
  const save = useMutation({ mutationFn: createEvidence, onSuccess: () => { cache.invalidateQueries({ queryKey: ['evidence'] }); setOpen(false) } })
  const advance = useMutation({ mutationFn: advanceEvidence, onSuccess: () => cache.invalidateQueries({ queryKey: ['evidence'] }) })
  const visible = data.filter((item) => `${item.title} ${item.owner} ${item.status}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => a.title.localeCompare(b.title))
  const approved = data.filter((item) => item.status === 'Approved').length
  const high = data.filter((item) => item.priority === 'High').length

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    save.mutate({ title: String(values.get('title')), owner: String(values.get('owner')), status: 'Draft', priority: String(values.get('priority')) as Evidence['priority'] })
  }

  return <main>
    <header className="hero"><div><span className="eyebrow">Trustworthy AI assurance</span><h1>Model Risk Evaluation Room</h1><p>Coordinate evidence, human review and release decisions for important AI systems.</p></div><button className="primary" onClick={() => setOpen(!open)}>{open ? 'Close form' : 'Add evaluation'}</button></header>
    <section className="metrics" aria-label="Evaluation summary"><article><span>Models tracked</span><strong>{isPending ? '…' : data.length}</strong><small>Shared assurance service</small></article><article><span>Approved</span><strong>{approved}</strong><small>Cleared for controlled use</small></article><article><span>High priority</span><strong>{high}</strong><small>Needs human attention</small></article></section>
    {open && <form className="panel form" onSubmit={submit}><h2>Add an evaluation</h2><label>AI system name<input required name="title" placeholder="Example: Document classification assistant" /></label><label>Responsible team<input required name="owner" placeholder="Example: Responsible AI Office" /></label><label>Priority<select name="priority"><option>High</option><option>Medium</option><option>Low</option></select></label><button className="primary" disabled={save.isPending}>{save.isPending ? 'Saving…' : 'Save evaluation'}</button>{save.error && <p role="alert">{save.error.message}</p>}</form>}
    <section className="panel"><div className="panel-title"><h2>Model evaluations</h2><span>{error ? 'Connection problem' : 'Live API data'}</span></div><label className="search">Find an evaluation<input aria-label="Find an evaluation" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, owner or status" /></label>{error && <p role="alert">{error.message}</p>}{!isPending && !error && visible.length === 0 && <p>No evaluations match this view.</p>}{visible.map((item) => <div className="row" key={item.id}><span className={`dot ${item.status === 'Approved' ? '' : 'degraded'}`} /><div><b>{item.title}</b><small>{item.owner} · {item.status}</small></div><strong>{item.priority}</strong>{item.status !== 'Approved' && <button className="secondary" disabled={advance.isPending} onClick={() => advance.mutate(item)}>Move to {item.status === 'Draft' ? 'review' : 'approved'}</button>}</div>)}</section>
  </main>
}

function About() { return <main><header className="hero"><div><span className="eyebrow">Why it matters</span><h1>AI decisions people can trust</h1></div></header><section className="panel prose"><h2>A clear path from evidence to approval</h2><p>Teams can see who owns a evaluation, where delivery stands and what needs attention before the next milestone.</p></section></main> }

export default function App() { return <div className="shell"><nav><b>Verity<span>/risk</span></b><div><NavLink to="/">Register</NavLink><NavLink to="/about">About</NavLink></div></nav><Routes><Route path="/" element={<Register />} /><Route path="/about" element={<About />} /></Routes></div> }
