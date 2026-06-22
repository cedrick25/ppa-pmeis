import Select from 'react-select';
import makeAnimated from 'react-select/animated';
import cn from 'classnames';

interface Props {
    id?: string,
    className?: string,
    onChange?: Function,
    placeholder?: string,
    options?: object,
    value?: object,
    hasError?: boolean,
    isClearable?: boolean,
    isLoading?: boolean,
    isDisabled?: boolean,
    isMulti?: boolean,
    rest?: any,
}

const SelectBox = ({
    id,
    className = '',
    onChange = () => void 0,
    placeholder = 'Select...',
    options,
    value,
    hasError,
    isClearable = true,
    isLoading = false,
    isDisabled = false,
    isMulti = false,
    ...rest
}: Props) => {
    const animatedComponents = makeAnimated();

    return (
        <Select
            inputId={id}
            instanceId={id}
            isClearable={isClearable}
            components={animatedComponents}
            options={options}
            className={cn(
                'rounded-md shadow',
                className,
            )}
            value={value}
            onChange={onChange}
            isMulti={isMulti}
            isDisabled={isDisabled || isLoading}
            placeholder={isLoading ? 'Loading...' : placeholder}
            menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            menuPosition="fixed"
            menuShouldScrollIntoView={false}
            styles={{
                menuPortal: (styles) => ({
                    ...styles,
                    zIndex: 9999,
                }),
                menu: (styles) => ({
                    ...styles,
                    minWidth: '100%',
                    width: 'max-content',
                }),
                option: (styles) => ({
                    ...styles,
                    whiteSpace: 'nowrap',
                }),
                singleValue: (styles) => ({
                    ...styles,
                    whiteSpace: 'nowrap',
                    maxWidth: 'none',
                }),
                valueContainer: (styles) => ({
                    ...styles,
                    flexWrap: 'nowrap',
                }),
                control: (styles, state) => ({
                    ...styles,
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    borderColor: state.isFocused
                        ? '#34D399'
                        : (
                            hasError
                                ? '#F87171'
                                : (
                                    (isDisabled || isLoading)
                                        ? '#F9FAFB'
                                        : 'white'
                                )
                        ),
                    backgroundColor: (isDisabled || isLoading)
                        ? '#F9FAFB'
                        : 'white',
                    borderRadius: '0.375rem',
                    boxShadow: 'none',
                    padding: '0 0.125rem',
                    ':hover': {
                        borderColor: state.isFocused
                            ? '#34D399'
                            : (
                                hasError
                                    ? '#F87171'
                                    : (
                                        (isDisabled || isLoading)
                                            ? '#F9FAFB'
                                            : 'white'
                                    )
                            ),
                        backgroundColor: (isDisabled || isLoading)
                            ? '#F9FAFB'
                            : 'white',
                    },
                }),
                multiValue: (styles) => ({
                    ...styles,
                    backgroundColor: '#10B981',
                    borderRadius: '0.375rem',
                }),
                multiValueLabel: (styles) => ({
                    ...styles,
                    color: 'white',
                }),
                multiValueRemove: (styles, { data }) => ({
                    ...styles,
                    borderRadius: '0.375rem',
                    color: 'white',
                    ':hover': {
                        backgroundColor: '#059669',
                        cursor: 'pointer'
                    },
                }),
            }}
            {...rest}
        />
    );
}

export default SelectBox;
