import { Header } from "../../../components";

const Dashboard = () => {

  const user = {
    name: "John Doe",
  };

  return (
    <main className="dashboard wrapper">
      <Header
        title={`Welcome ${user?.name ?? 'Guest'}`}
        description={'Track activity, trends and popular destinations in real time'}
        />
        Dashboard page contents
    </main>
  )
}

export default Dashboard
