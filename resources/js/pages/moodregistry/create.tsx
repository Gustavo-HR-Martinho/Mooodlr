import { Head, Link, usePage, router} from '@inertiajs/react';
import React from 'react';
import { MoodSlider } from '@/components/ui/moodSlider';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRoute } from 'ziggy-js';

interface MoodProps {
    morning_mood_score: number;
    afternoon_mood_score: number;
    evening_mood_score: number;
    food_score: number;
    sleep_score: number;
    [key: string]: any;
}

export default function Create() {
    const [registryStage, setRegistryStage] = React.useState(0);

    const [mood, setMood] = React.useState({
        morning_mood_score: 3,
        afternoon_mood_score: 3,
        evening_mood_score: 3,
        food_score: 3,
        sleep_score: 3,
    } as MoodProps);

    const moodsSliderDOMS = [
        [
            <section className='flex flex-col pb-10 items-center gap-12'>
                <h2 className="text-xl font-semibold">Como você se sentiu pela manhã?</h2>
                <MoodSlider
                    id="slider-morning-mood"
                    value={[mood.morning_mood_score]}
                    onValueChange={(value) => {
                        setMood(prevMood => ({
                            ...prevMood,
                            morning_mood_score: value[0]
                        }));
                    }}
                    max={5}
                    step={1}
                    defaultValue={[mood.morning_mood_score]}
                />
            </section>
        ],[
            <section className='flex flex-col pb-10 items-center gap-12'>
                <h2 className="text-xl font-semibold">Como você se sentiu pela tarde?</h2>
                <MoodSlider
                    id="slider-afternoon-mood"
                    value={[mood.afternoon_mood_score]}
                    onValueChange={(value) => {
                        setMood(prevMood => ({
                            ...prevMood,
                            afternoon_mood_score: value[0]
                        }));
                    }}
                    max={5}
                    step={1}
                    defaultValue={[mood.afternoon_mood_score]}
                />
            </section>
        ],[
            <section className='flex flex-col pb-10 items-center gap-12'>
                <h2 className="text-xl font-semibold">Como você se sentiu pela noite?</h2>
                <MoodSlider
                    id="slider-evening-mood"
                    value={[mood.evening_mood_score]}
                    onValueChange={(value) => {
                        setMood(prevMood => ({
                            ...prevMood,
                            evening_mood_score: value[0]
                        }));
                    }}
                    max={5}
                    step={1}
                    defaultValue={[mood.evening_mood_score]}
                />
            </section>
        ],[
            <section className='flex flex-col pb-10 items-center gap-12'>
                <h2 className="text-xl font-semibold">Como você se alimentou hoje?</h2>
                <MoodSlider
                    id="slider-food-score"
                    value={[mood.food_score]}
                    onValueChange={(value) => {
                        setMood(prevMood => ({
                            ...prevMood,
                            food_score: value[0]
                        }));
                    }}
                    max={5}
                    step={1}
                    defaultValue={[mood.food_score]}
                />
            </section>
        ],[
            <section className='flex flex-col pb-10 items-center gap-12'>
                <h2 className="text-xl font-semibold">Como você dormiu hoje?</h2>
                <MoodSlider
                    id="slider-sleep-score"
                    value={[mood.sleep_score]}
                    onValueChange={(value) => {
                        setMood(prevMood => ({
                            ...prevMood,
                            sleep_score: value[0]
                        }));
                    }}
                    max={5}
                    step={1}
                    defaultValue={[mood.sleep_score]}
                />
            </section>
        ],
    ];

    const route = useRoute();
    const submitMoodRegistry = () => {
        // Submit mood registry logic here     
        router.post(route('registry.store'), mood, {
            onSuccess: () => {
                router.visit(route('dashboard'));
            }
        });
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
            <div 
                className="h-screen w-screen bg-no-repeat bg-cover flex justify-center"
                style={{ backgroundImage: `url(/images/backgrounds/Background_${registryStage+1}.png)` }}
            >
                {registryStage === 0 ? (
                    <header className='absolute top-20'>
                        <h1 className="text-3xl font-bold text-center text-balance">Vamos registrar seu Moood de hoje!</h1>
                    </header>
                ) : null}
                <div className='mt-40 corner-squircle rounded-3xl flex flex-col justify-center items-center gap-10 h-fit w-1/3 max-w-5xl px-20 py-10 bg-white/20 bg-clip-padding backdrop-blur-xl shadow-md bg-opacity-0 text-white'>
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
                            onClick={() => { registryStage < moodsSliderDOMS.length - 1 ? setRegistryStage(registryStage + 1) : submitMoodRegistry(); }}
                        >
                                Confirmar
                        </Button>
                    </footer>
                   
                </div>
            </div>
        </>
    );
}