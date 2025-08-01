export function useApiCall() {
    // const isPageDataLoaded = useState('page-data-loaded', () => false);
    const isPageDataLoaded = ref(false);

    const callApi = async (url, options = {}) => {
        console.log('### Calling API - START')
        const result = await $fetch('/api/delayed-post')

        isPageDataLoaded.value = true;

        console.log('### Calling API - END')
        return result;
    }

    return {
        isPageDataLoaded,
        callApi
    }
}
