import { Head, Link, usePage } from '@inertiajs/react';
import React from 'react';
import { MoodSlider } from '@/components/ui/moodSlider';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface MoodProps {
    morningMoodScore: number;
    afternoonMoodScore: number;
    eveningMoodScore: number;
    foodscore: number;
    sleepscore: number;
}

export default function Welcome() {
    
    const [registryStage, setRegistryStage] = React.useState(0);

    const [mood, setMood] = React.useState({
        morningMoodScore: 3,
        afternoonMoodScore: 3,
        eveningMoodScore: 3,
        foodscore: 3,
        sleepscore: 3,
    } as MoodProps);

    const moodsSliderDOMS = [
        [
            <section className='flex flex-col pb-10 items-center gap-12'>
                <h2 className="text-xl font-semibold">Como você se sentiu pela manhã?</h2>
                <MoodSlider
                    id="slider-morning-mood"
                    value={[mood.morningMoodScore]}
                    onValueChange={(value) => {
                        setMood(prevMood => ({
                            ...prevMood,
                            morningMoodScore: value[0]
                        }));
                    }}
                    max={5}
                    step={1}
                    defaultValue={[mood.morningMoodScore]}
                />
            </section>
        ],[
            <section className='flex flex-col pb-10 items-center gap-12'>
                <h2 className="text-xl font-semibold">Como você se sentiu pela tarde?</h2>
                <MoodSlider
                    id="slider-afternoon-mood"
                    value={[mood.afternoonMoodScore]}
                    onValueChange={(value) => {
                        setMood(prevMood => ({
                            ...prevMood,
                            afternoonMoodScore: value[0]
                        }));
                    }}
                    max={5}
                    step={1}
                    defaultValue={[mood.afternoonMoodScore]}
                />
            </section>
        ],[
            <section className='flex flex-col pb-10 items-center gap-12'>
                <h2 className="text-xl font-semibold">Como você se sentiu pela noite?</h2>
                <MoodSlider
                    id="slider-evening-mood"
                    value={[mood.eveningMoodScore]}
                    onValueChange={(value) => {
                        setMood(prevMood => ({
                            ...prevMood,
                            eveningMoodScore: value[0]
                        }));
                    }}
                    max={5}
                    step={1}
                    defaultValue={[mood.eveningMoodScore]}
                />
            </section>
        ],[
            <section className='flex flex-col pb-10 items-center gap-12'>
                <h2 className="text-xl font-semibold">Como você se alimentou hoje?</h2>
                <MoodSlider
                    id="slider-food-score"
                    value={[mood.foodscore]}
                    onValueChange={(value) => {
                        setMood(prevMood => ({
                            ...prevMood,
                            foodscore: value[0]
                        }));
                    }}
                    max={5}
                    step={1}
                    defaultValue={[mood.foodscore]}
                />
            </section>
        ],[
            <section className='flex flex-col pb-10 items-center gap-12'>
                <h2 className="text-xl font-semibold">Como você dormiu hoje?</h2>
                <MoodSlider
                    id="slider-sleep-score"
                    value={[mood.sleepscore]}
                    onValueChange={(value) => {
                        setMood(prevMood => ({
                            ...prevMood,
                            sleepscore: value[0]
                        }));
                    }}
                    max={5}
                    step={1}
                    defaultValue={[mood.sleepscore]}
                />
            </section>
        ],
    ];

    const submitMoodRegistry = () => {
        // Submit mood registry logic here
        console.log("Mood Registry Submitted:", mood);
    };

    return (
        <>
            <Head title="Create Mood Registry">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <div className="h-screen w-screen bg-[url(/images/farmbackground.jpg)] bg-no-repeat bg-cover flex justify-center items-center">
                {registryStage === 0 ? (
                    <header className='absolute top-20'>
                        <h1 className="text-3xl font-bold text-center text-balance">Vamos registrar seu Moood de hoje!</h1>
                    </header>
                ) : null}
                <div className='corner-squircle rounded-3xl flex flex-col justify-center items-center gap-10 h-fit w-1/3 max-w-5xl px-20 py-10 bg-white/20 bg-clip-padding backdrop-blur-xl shadow-md bg-opacity-0 text-white'>
                    {moodsSliderDOMS[registryStage]}
                    <footer className='flex gap-5'>
                        {registryStage > 0 ? (
                            <Button 
                                className='w-fit bg-white/20 ring ring-white/20 text-white hover:bg-white/30 hover:translate-y-px transition-all shadow-none hover:shadow-xl'
                                onClick={() => setRegistryStage(registryStage - 1)}>
                                <ArrowLeft />
                            </Button>
                        ): null}
                        <Button 
                            className='w-fit bg-white/20 ring ring-white/20 text-white hover:bg-white/30 hover:translate-y-px transition-all shadow-none hover:shadow-xl'
                            onClick={() => { registryStage < moodsSliderDOMS.length - 1 ? setRegistryStage(registryStage + 1) : submitMoodRegistry(); }}>
                        >
                                Confirmar
                        </Button>
                    </footer>
                   
                </div>
            </div>
        </>
    );
}