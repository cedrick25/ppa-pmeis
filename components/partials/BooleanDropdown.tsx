import SelectBox from './SelectBox';

interface Props {
    className?: string,
    onChange?: Function,
    options?: object,
    value?: object,
    hasError?: boolean,
    isRequired?: boolean, 
    isDisabled?: boolean, 
}

export default ({
    className = '',
    onChange = () => void 0,
    value,
    hasError,
    isRequired = true,
    isDisabled = false,
}: Props) => 
    <SelectBox
        className={className}
        options={[
            {
                label: 'Yes',
                value: true,
            },
            {
                label: 'No',
                value: false,
            },
        ]}
        value={value}
        onChange={onChange}
        hasError={hasError}
        isRequired={isRequired}
        isDisabled={isDisabled}
    />
