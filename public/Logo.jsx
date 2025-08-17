export const Logo = ({ height, width, className }) => {
    return (
        <>
            <div>
                <svg fill="none" height={height} viewBox="0 0 36 48" width={width} className={className}>
                    <path
                        clipRule="evenodd"
                        d="m8 6c-4.41828 0-8 3.58172-8 8v20c0 4.4183 3.58172 8 8 8h20c4.4183 0 8-3.5817 8-8v-20c0-4.41828-3.5817-8-8-8zm0 5c-1.65685 0-3 1.3431-3 3v20c0 1.6569 1.34315 3 3 3h7c1.6569 0 3-1.3431 3-3v-20c0-1.6569-1.3431-3-3-3z"
                        fill="#fff"
                        fillRule="evenodd"
                    />
                </svg>
            </div>
        </>
    );
};
