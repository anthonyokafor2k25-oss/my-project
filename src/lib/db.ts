
import img1 from '../assets/img1.jpg'
import img2 from '../assets/img2.jpg'

type arrObj =
    {
        id: number;
        title: string;
        desc: string;
        img: string;
        isAvailable: boolean;
    }

const myarr : arrObj[] = [
    {
        id: 1,
        title: 'Atuopedic Bed',
        desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letrasets Body Type sheets',
        img: img1,
        isAvailable: true
    }, 
    {
        id: 2,
        title: 'Atuopedic Bed',
        desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letrasets Body Type sheets',
        img: img2,
        isAvailable: false
    }
]

export default myarr