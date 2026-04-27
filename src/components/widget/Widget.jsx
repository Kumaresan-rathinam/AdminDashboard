/* import "./widget.scss";
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import MonetizationOnOutlinedIcon from '@mui/icons-material/MonetizationOnOutlined';

const Widget = ({ type }) => {
    let data;

    //temporary
    const amount = 100;
    const diff = 20;

    switch (type) {
        case "user":
            data = {
                title: "USERS",
                isMoney: false,
                link: "See all users",
                icon: <PersonOutlinedIcon
                    className="icon"
                    style={{
                        color: "crimson",
                        backgroundColor: "rgb(255, 0, 0, 0.2)"
                    }}
                />,
            };
            break;
        case "order":
            data = {
                title: "ORDERS",
                isMoney: false,
                link: "View all orders",
                icon: <ShoppingCartOutlinedIcon 
                className="icon" 
                style={{
                    color: "goldenrod",
                    backgroundColor: "rgb(218, 165, 32, 0.2)"
                }}
                />,
            };
            break;
        case "earning":
            data = {
                title: "EARNINGS",
                isMoney: true,
                link: "View net earnings",
                icon: <MonetizationOnOutlinedIcon 
                className="icon" 
                style={{
                    color: "green",
                    backgroundColor: "rgb(0, 128, 0, 0.2)"
                }}
                />,
            };
            break;
        case "balance":
            data = {
                title: "BALANCE",
                isMoney: true,
                link: "See details",
                icon: <AccountBalanceWalletOutlinedIcon 
                className="icon" 
                style={{
                    color: "purple",
                    backgroundColor: "rgb(128, 0, 128, 0.2)"
                }}
                />,
            };
            break;
        default:
            break;
    }

    return (
        <div className="widget">
            <div className="left">
                <span className="title">{data.title}</span>
                <span className="counter">{data.isMoney && "$"}{amount}</span>
                <span className="link">{data.link}</span>
            </div>
            <div className="right">
                <div className="percentage positive">
                    <KeyboardArrowUpIcon />
                    {diff}%
                </div>
                {data.icon}
            </div>
        </div>
    )
}
export default Widget; */


/* Code using API data */
/* import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import MonetizationOnOutlinedIcon from '@mui/icons-material/MonetizationOnOutlined';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import "./widget.scss";

const Widget = ({ type }) => {
    const [data, setData] = useState({});
    const [amount, setAmount] = useState(0);
    const [diff, setDiff] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost:3000/dashboard/widgets');
                const result = response.data;
                // console.log(result);

                const widgetData = result.find(item => item.title.toLowerCase() === type.toLowerCase());
                console.log(widgetData);

                if (widgetData) {
                    setAmount(widgetData.type === "currency" ? `$${widgetData.count}` : widgetData.count);
                    setDiff(widgetData.percentage);

                    setData({
                        title: widgetData.title.toUpperCase(),
                        // isMoney: widgetData.type === "currency",
                        link: widgetData.link_text,
                        icon: getIcon(type),
                    });
                }
            }
            catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchData();
    }, [type]);

    const getIcon = (type) => {
        switch (type) {
            case "users":
                return <PersonOutlinedIcon className="icon" style={{ color: "crimson", backgroundColor: "rgb(255, 0, 0, 0.2)" }} />;
            case "orders":
                return <ShoppingCartOutlinedIcon className="icon" style={{ color: "goldenrod", backgroundColor: "rgb(218, 165, 32, 0.2)" }} />;
            case "earnings":
                return <MonetizationOnOutlinedIcon className="icon" style={{ color: "green", backgroundColor: "rgb(0, 128, 0, 0.2)" }} />;
            case "balance":
                return <AccountBalanceWalletOutlinedIcon className="icon" style={{ color: "purple", backgroundColor: "rgb(128, 0, 128, 0.2)" }} />;
            default:
                return null;
        }
    };

    return (
        <div className="widget">
            <div className="left">
                <span className="title">{data.title}</span>
                <span className="counter">{amount}</span>
                <span className="link">{data.link}</span>
            </div>
            <div className="right">
                <div className={`percentage ${diff >= 0 ? 'positive' : 'negative'}`}>
                    <KeyboardArrowUpIcon />
                    {diff}%
                </div>
                {data.icon}
            </div>
        </div>
    );
}
export default Widget; */

/* One API call for all 4 widgets */
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import MonetizationOnOutlinedIcon from '@mui/icons-material/MonetizationOnOutlined';
import React from 'react';
import "./widget.scss";

const Widget = ({ type, widgetData }) => {
    const amount = widgetData.type === "currency" ? `$${widgetData.count}` : widgetData.count;
    const diff = widgetData.percentage;

    const getIcon = (type) => {
        switch (type) {
            case "Users":
                return <PersonOutlinedIcon className="icon" style={{ color: "crimson", backgroundColor: "rgb(255, 0, 0, 0.2)" }} />;
            case "Orders":
                return <ShoppingCartOutlinedIcon className="icon" style={{ color: "goldenrod", backgroundColor: "rgb(218, 165, 32, 0.2)" }} />;
            case "Earnings":
                return <MonetizationOnOutlinedIcon className="icon" style={{ color: "green", backgroundColor: "rgb(0, 128, 0, 0.2)" }} />;
            case "Balance":
                return <AccountBalanceWalletOutlinedIcon className="icon" style={{ color: "purple", backgroundColor: "rgb(128, 0, 128, 0.2)" }} />;
            default:
                return null;
        }
    };

    return (
        <div className="widget">
            <div className="left">
                <span className="title">{widgetData.title.toUpperCase()}</span>
                <span className="counter">{amount}</span>
                <span className="link">{widgetData.link_text}</span>
            </div>
            <div className="right">
                <div className={`percentage ${diff >= 0 ? 'positive' : 'negative'}`}>
                    <KeyboardArrowUpIcon />
                    {diff}%
                </div>
                {getIcon(type)}
            </div>
        </div>
    );
};

export default Widget;