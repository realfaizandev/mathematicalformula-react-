export default function First() {
    return (
        <>
            <p>
                (<em>a</em> + <em>b</em> + <em>c</em>)<sup>3</sup> =
                <em>a</em><sup>3</sup> + <em>b</em><sup>3</sup> + <em>c</em><sup>3</sup> + 6<em>abc</em>
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                + 3(<em>a</em><sup>2</sup><em>b</em> + <em>ab</em><sup>2</sup> + <em>b</em><sup>2</sup><em>c</em> +
                <em>bc</em><sup>2</sup> + <em>c</em><sup>2</sup><em>a</em> + <em>ca</em><sup>2</sup>)
            </p>
        </>
    );
}