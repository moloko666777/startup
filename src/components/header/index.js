
import startupLogo from '/src/image/startup13.svg'

export default () => `
<section>
<div class="flex justify-between items-center">
<div>
    <a class="font-inter" href="/">
    <img src="${startupLogo}" alt="logo" class=""/>
</a>
</div>
<div class="">
    <ul class="flex justify-baseline space-x-47 bg-body py-22 px-42 border border-gray-06 rounded-20">
        <li>
            <a class="font-inter font-bold" href="/">Home</a>
        </li>
        <li>
            <a class="font-raleway" href="/">Home</a>
        </li>
        <li>
            <a href="/">How it Works</a>
        </li>
        <li>
            <a href="/">Services</a>
        </li>
    </ul>
</div>
<div>
<a href="#">Sign In</a>
<button>
Sign Up
</button>
</div>
</div>
</section>
`