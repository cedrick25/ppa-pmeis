import SelectBox from '../../../components/partials/SelectBox';

interface Props {
    value?: boolean | object | null,
    rest?: any,
}

const options = [
    {
        'label': 'Yes',
        'value': true,
    },
    {
        'label': 'No',
        'value': false,
    },
];

const BooleanDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={options}
        value={
            typeof value === 'object'
                ? value
                : options.find(obj => obj.value === value)
        }
        {...rest}
    />

export { options as booleanOptions };
export default BooleanDropdown;
