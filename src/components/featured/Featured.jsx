/* import "./featured.scss";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpOutlinedIcon from '@mui/icons-material/KeyboardArrowUpOutlined';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const Featured = () => {
    return (
        <div className="featured">
            <div className="top">
                <h1 className="title">Total Revenue</h1>
                <MoreVertIcon fontSize="small" />
            </div>
            <div className="bottom">
                <div className="featuredChart">
                    <CircularProgressbar value={70} text={"70%"} strokeWidth={5} />
                </div>
                <p className="title">Total sales made today</p>
                <p className="amount">$420</p>
                <p className="desc">
                    Previous transactions processing. Last payment may not be included.
                </p>
                <div className="summary">
                    <div className="item">
                        <div className="itemTitle">Target</div>
                        <div className="itemResult negative">
                            <KeyboardArrowDownIcon fontSize="small" />
                            <div className="resultAmount">$12.4k</div>
                        </div>
                    </div>
                    <div className="item">
                        <div className="itemTitle">Last Week</div>
                        <div className="itemResult positive">
                            <KeyboardArrowUpOutlinedIcon fontSize="small" />
                            <div className="resultAmount">$12.4k</div>
                        </div>
                    </div>
                    <div className="item">
                        <div className="itemTitle">Last Month</div>
                        <div className="itemResult positive">
                            <KeyboardArrowUpOutlinedIcon fontSize="small" />
                            <div className="resultAmount">$12.4k</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Featured; */

import MoreVertIcon from '@mui/icons-material/MoreVert';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpOutlinedIcon from '@mui/icons-material/KeyboardArrowUpOutlined';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { fetchFeaturedData } from './api.js';
import { formatValue } from './utils.js';
import React, { useEffect, useState } from 'react';
import "./featured.scss";

const Featured = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getData = async () => {
            try {
                const result = await fetchFeaturedData();
                setData(result);
            }
            catch (err) {
                setError(err);
            }
            finally {
                setLoading(false);
            }
        };

        getData();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;

    const summaryItems = [
        { title: "Target", value: data.target.value, trend: data.target.trend },
        { title: "Last Week", value: data.last_week.value, trend: data.last_week.trend },
        { title: "Last Month", value: data.last_month.value, trend: data.last_month.trend },
    ];

    return (
        <div className="featured">
            <div className="top">
                <h1 className="title">Total Revenue</h1>
                <MoreVertIcon fontSize="small" />
            </div>
            <div className="bottom">
                <div className="featuredChart">
                    <CircularProgressbar value={data.percentage} text={`${data.percentage}%`} strokeWidth={5} />
                </div>
                <p className="title">Total sales made today</p>
                <p className="amount">${formatValue(data.totalSales || 0)}</p>
                <p className="desc">
                    Previous transactions processing. Last payment may not be included.
                </p>
                <div className="summary">
                    {summaryItems.map((item) => (
                        <div className="item" key={item.title}>
                            <div className="itemTitle">{item.title}</div>
                            <div className={`itemResult ${item.trend === 'upwards' ? 'positive' : 'negative'}`}>
                                {item.trend === 'upwards' ? <KeyboardArrowUpOutlinedIcon fontSize="small" /> : <KeyboardArrowDownIcon fontSize="small" />}
                                <div className="resultAmount">${formatValue(item.value)}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Featured;
