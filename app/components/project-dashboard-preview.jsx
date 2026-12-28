import { FiGrid, FiPackage, FiShoppingBag, FiBox, FiBarChart2, FiSettings } from 'react-icons/fi';

export default function ProjectDashboardPreview() {
  return <div className="showcase-dashboard" aria-label="Shrusti dashboard interface concept with illustrative data">
    <aside className="showcase-dashboard-sidebar"><strong><span>S.</span>Shrusti</strong>{[{Icon:FiGrid,label:'Dashboard'},{Icon:FiPackage,label:'Production'},{Icon:FiShoppingBag,label:'Orders'},{Icon:FiBox,label:'Inventory'},{Icon:FiBarChart2,label:'Reports'},{Icon:FiSettings,label:'Settings'}].map(({Icon,label}) => <div key={label}><Icon />{label}</div>)}</aside>
    <div className="showcase-dashboard-main"><div className="showcase-dashboard-top"><strong>Production Overview</strong><span>Sample data</span></div><div className="showcase-dashboard-metrics">{[['Total Production','2,840'],['Active Staff','48'],['Orders Fulfilled','126']].map(([label,value]) => <div key={label}><small>{label}</small><b>{value}</b></div>)}</div><div className="showcase-dashboard-chart"><strong>Production Performance</strong><div>{[25,49,38,62,43,72,57,82,71,94].map((height,index) => <i key={index} style={{height:`${height}%`}} />)}</div></div></div>
  </div>;
}
