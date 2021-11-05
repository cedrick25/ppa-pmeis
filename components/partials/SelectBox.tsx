import Select from 'react-select';
import makeAnimated from 'react-select/animated';
import cn from 'classnames';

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
    options,
    value,
    hasError,
    isRequired = true, 
    isDisabled = false, 
}: Props) => {
    const animatedComponents = makeAnimated();

    return (
        <Select
            isClearable={true}
            components={animatedComponents}
            options={options}
            className={cn('rounded-md shadow', className)}
            isRequired={isRequired}
            isDisabled={isDisabled}
            value={value}
            onChange={onChange}
            styles={{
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
                                    isDisabled 
                                        ? '#F3F4F6' 
                                        : 'white'
                                )
                        ),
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
                                        isDisabled 
                                            ? '#F3F4F6' 
                                            : 'white'
                                    )
                            ),
                    },
                }),
            }}
        />
    );
}
