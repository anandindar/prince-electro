import React from 'react'

export default function SearchBar({value, onChange}){
  return (
    <div className="searchbar container">
      <input type="search" placeholder="Search products..." value={value} onChange={e => onChange(e.target.value)} />
    </div>
  )
}
