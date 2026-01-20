import React from 'react';
import LayOut from '../../components/layout/LayOut';
import Container from '../../components/container/Container';
import BannerCard from '../../components/banner card/BannerCard';

export default function About(){
    return(
        <LayOut>
            <Container>
                <BannerCard/>
                <BannerCard/>
                <BannerCard/>
                <BannerCard/>
                
            </Container>
        </LayOut>
    )
}