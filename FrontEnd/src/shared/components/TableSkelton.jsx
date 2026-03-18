import { Placeholder } from "react-bootstrap";

function TableSkelton({theadRows , tbodyRows}){
return(
    <table className='table d-table'>
                        <thead>
                            <tr >
                                {Array.from({length : theadRows}).map((_ , index) => (
                                      <td >
                                        <Placeholder style={{ width: '75%' }} bg="secondary" />
                                      </td>
                                ))}
                            </tr>
                          </thead>
                          <tbody>
                            {Array.from({ length: tbodyRows }).map((_, index) => (
                              <tr >
                                {Array.from({length : theadRows}).map((_ , index) => (
                                      <td >
                                        <Placeholder style={{ width: '100%' }} bg="secondary" />
                                      </td>
                                ))}
                            </tr>
                                ))}
                          </tbody>
                      </table>
)
}

export default TableSkelton;