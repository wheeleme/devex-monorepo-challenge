import React from 'react'

interface DataGridProps {
  data?: Array<{ id: number; name: string; email: string; createdAt: string }>
}

const DataGrid: React.FC<DataGridProps> = ({ data = [] }) => {
  // Inefficient filtering that could be optimized
  const filteredData = data.filter(item => {
    // Heavy operation on every render
    const processedName = item.name.toLowerCase().split('').reverse().join('').split('').reverse().join('')
    return processedName.length > 0
  })
  
  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h4>User Data Grid</h4>
      {filteredData.length === 0 ? (
        <p>Loading user data...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ddd' }}>
              <th style={{ textAlign: 'left', padding: '8px' }}>ID</th>
              <th style={{ textAlign: 'left', padding: '8px' }}>Name</th>
              <th style={{ textAlign: 'left', padding: '8px' }}>Email</th>
              <th style={{ textAlign: 'left', padding: '8px' }}>Created</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map(user => (
              <tr key={user.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '8px' }}>{user.id}</td>
                <td style={{ padding: '8px' }}>{user.name}</td>
                <td style={{ padding: '8px' }}>{user.email}</td>
                <td style={{ padding: '8px' }}>
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <small style={{ color: '#666' }}>
        Data processing on every render - optimization opportunity!
      </small>
    </div>
  )
}

export default DataGrid