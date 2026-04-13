import RelatedFilmsCard from "../../components/cards/RelatedFilmsCard/RelatedFilmsCard";
import DetailLayout from "../../components/sections/DetailLayout/DetailLayout";
import StarshipCard from "../../components/cards/StarshipCard/StarshipCard";
import Main from "../../components/sections/Main/Main";
import { getStarship } from "../../lib/api";
import { getResourceBackLabel, getResourceListHref } from "../../lib/getResourceSubtitle";

type StarshipPageProps = {
    params: Promise<{ id: string }>;
};

export default async function StarshipPage({ params }: StarshipPageProps) {
    const { id } = await params;
    const starship = await getStarship(Number(id));

    return (
        <Main topAlign>
            <DetailLayout
                main={
                    <StarshipCard
                        starship={starship}
                        backHref={getResourceListHref(starship.url)}
                        backLabel={getResourceBackLabel(starship.url)}
                    />
                }
                aside={<RelatedFilmsCard filmUrls={starship.films} />}
            />
        </Main>
    );
}
