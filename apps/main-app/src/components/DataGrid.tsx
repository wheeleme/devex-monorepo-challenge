import React, { useMemo } from 'react'
import DataGridView from './views/DataGridView'

interface DataGridProps {
    data?: Array<{ id: number; name: string; email: string; createdAt: string }>
}

const DataGrid: React.FC<DataGridProps> = ({ data = [] }) => {
    const filteredData = useMemo(
        () => data.filter(item => item.name.trim().length > 0),
        [data]
    )

    return <DataGridView filteredData={filteredData} />
}

export default DataGrid
