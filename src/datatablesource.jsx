export const userColumns = [
    {
        field: 'id',
        headerName: 'ID',
        width: 70
    },
    {
        field: "user",
        headerName: "User",
        width: 230,
        renderCell: (params) => {
            return (
                <div className="cellWithImg">
                    <img className="cellImg" src={params.row.img} alt="avatar" />
                    {params.row.username}
                </div>
            )
        }
    },
    {
        field: 'email',
        headerName: 'Email',
        width: 230
    },
    {
        field: 'age',
        headerName: 'Age',
        width: 100
    },
    {
        field: 'status',
        headerName: 'Status',
        width: 160,
        renderCell: (params) => {
            return(
                <div className={`cellWithStatus ${params.row.status}`}>{params.row.status}</div>
            )
        }
    }
]

//temporary data
export const userRows = [
    {
        id: 1,
        username: "snow1",
        img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
        status: "active",
        email: "1snow@gmail.com",
        age: 35,
    },
    {
        id: 2,
        username: "snow2",
        img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
        status: "active",
        email: "2snow@gmail.com",
        age: 45,
    },
    {
        id: 3,
        username: "snow3",
        img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
        status: "passive",
        email: "3snow@gmail.com",
        age: 55,
    },
    {
        id: 4,
        username: "snow4",
        img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
        status: "pending",
        email: "4snow@gmail.com",
        age: 10,
    },
    {
        id: 5,
        username: "snow5",
        img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
        status: "active",
        email: "5snow@gmail.com",
        age: 20,
    },
    {
        id: 6,
        username: "snow6",
        img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
        status: "passive",
        email: "6snow@gmail.com",
        age: 30,
    },
    {
        id: 7,
        username: "snow7",
        img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
        status: "pending",
        email: "7snow@gmail.com",
        age: 40,
    },
    {
        id: 8,
        username: "snow8",
        img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
        status: "active",
        email: "8snow@gmail.com",
        age: 34,
    },
    {
        id: 9,
        username: "snow9",
        img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
        status: "passive",
        email: "9snow@gmail.com",
        age: 23,
    },
    {
        id: 10,
        username: "snow10",
        img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
        status: "pending",
        email: "10snow@gmail.com",
        age: 16,
    },
]