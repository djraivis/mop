import DetailsCard from "../../components/cards/DetailsCard/DetailsCard";
import RelatedEntitiesPanel from "../../components/cards/RelatedEntitiesPanel/RelatedEntitiesPanel";
import DetailLayout from "../../components/sections/DetailLayout/DetailLayout";
import Main from "../../components/sections/Main/Main";
import { getFilm } from "../../lib/api";
import { getResourceBackLabel, getResourceListHref, getResourceSubtitle } from "../../lib/getResourceSubtitle";

type FilmPageProps = {
    params: Promise<{ id: string }>;
};

export default async function FilmPage({ params }: FilmPageProps) {
    const { id } = await params;
    const film = await getFilm(Number(id));

    return (
        <Main topAlign resource="films">
            <DetailLayout
                main={
                    <DetailsCard
                        title={film.title}
                        subtitle={getResourceSubtitle(film.url)} // The subtitle for films is just the release date, so we can omit it
                        backHref={getResourceListHref(film.url)} // The list href for films is just "/films", so we can omit it
                        backLabel={getResourceBackLabel(film.url)} // The back label for films is a bit long, so we can just use "Films"
                        description={film.opening_crawl}
                        rows={[
                            { label: "Episode", value: String(film.episode_id) },
                            { label: "Director", value: film.director },
                            { label: "Producer", value: film.producer },
                            { label: "Release Date", value: film.release_date },
                        ]}
                    />
                }
                aside={
                    <RelatedEntitiesPanel
                        groups={[
                            { title: "Characters", urls: film.characters },
                            { title: "Planets", urls: film.planets },
                            { title: "Starships", urls: film.starships },
                            { title: "Vehicles", urls: film.vehicles },
                            { title: "Species", urls: film.species },
                        ]}
                    />
                }
            />
        </Main>
    );
}