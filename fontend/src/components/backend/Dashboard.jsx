import Header from '../../components/common/Header'
import Footer from '../../components/common/Footer'
import Sidebar from '../common/Sidebar'
const Dashboard = () => {
    return (
        <>
            <Header />
            <main className='dashboard my-5'>
                <div className="container">
                    <div className="row">
                        <div className="col-md-3">
                            <Sidebar />
                        </div>
                        <div className="col-md-9">
                            {/* Dashboard */}
                            <div className="card shadow border-0">
                                <h5>Dashboard</h5>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}

export default Dashboard