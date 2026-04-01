import {Header} from "../../../components";

const Trips  = () => {
    return (
        <main className="all-users wrapper">
            <Header
                title="Trips"
                description="View & edit AI-generated travel plans"
                ctaText="Create a trip"
                ctaUrl="/trips/create"
            />
        </main>
    )
}
export default Trips
