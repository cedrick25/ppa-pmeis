import SelectBox from '../../components/partials/SelectBox';

interface Props {
    rest?: any,
}

const options = [
    {
        label: 'Yes',
        value: true,
    },
    {
        label: 'No',
        value: false,
    },
];

export default ({
    ...rest
}: Props) =>
    <SelectBox
        options={options}
        {...rest}
    />
