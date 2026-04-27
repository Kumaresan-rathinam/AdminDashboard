import "./datatable.scss";
import { DataGrid } from '@mui/x-data-grid';
import { userColumns, userRows } from "../../datatablesource";
import { Link } from "react-router-dom";
import { useState } from "react";

const paginationModel = { page: 0, pageSize: 9 }; // page: 0 => first page in zero-based indexing; pageSize: 9 => number of items to display on each page

const Datatable = () => {

    const [data, setData] = useState(userRows)

    const handleDelete = (id)=>{
        setData(data.filter((item) => item.id !== id));
    }

    const actionColumn = [
        {
            field: 'action',
            headerName: 'Action',
            width: 200,
            renderCell: (params) => {
                return (
                    <div className="cellAction">
                        <Link to="/users/test" style={{ textDecoration: "none" }}>
                            <div className="viewButton">View</div>
                        </Link>
                        <div className="deleteButton" onClick={()=>handleDelete(params.row.id)}>Delete</div>
                    </div>
                )
            }
        },
    ]
    return (
        <div className="datatable">
            <div className="datatableTitle">
                Add New User
                <Link to="/users/new" className="link" >
                    Add New
                </Link>
            </div>
            <DataGrid
                className="datagrid"
                rows={data}  // rows={userRows} => Before useState we use this code only
                columns={userColumns.concat(actionColumn)}
                initialState={{ pagination: { paginationModel } }}
                // pageSizeOptions={[9, 10]}
                checkboxSelection
                sx={{ border: 0 }}
            />
        </div>
    )
}
export default Datatable;