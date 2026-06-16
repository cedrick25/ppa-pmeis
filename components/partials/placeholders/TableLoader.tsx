
interface Props {
    headers?: Array<string>,
    rowCount?: number,
}

const TableLoader = ({
    headers  = ['Name', 'Actions'], 
    rowCount = 10,
}: Props) => 
    <table className="table">
        <thead className="table-head">
            <tr>
                {
                    headers.map(header => 
                        <th key={header} className="table-header">
                            <span className="bg-white rounded animate-pulse whitespace-nowrap">{header}</span>
                        </th>
                    )
                }
            </tr>
        </thead>
        <tbody>
            {
                [...Array(parseInt(rowCount)).keys()].map(row => 
                    <tr key={row}>
                        {
                            [...Array(headers.length).keys()].map(col => 
                                <td key={col} className="px-6 py-4">
                                    <div className="h-5 bg-gray-200 rounded animate-pulse"></div>
                                </td>
                            )
                        }
                    </tr>
                )
            }
        </tbody>
    </table>

export default TableLoader;