function selectionSort(arr: number[]): number[] {
    let sortedIdx: number = -1;
    let buffer: number = 0;
    for (let i = 0; i < arr.length; i++) {
        let minIdx: number = 0;
        let slicedArr: number[] = arr.slice(sortedIdx + 1);
        for (const idx in slicedArr) {
            if (slicedArr[Number(idx)] <= slicedArr[minIdx]) {
                minIdx = Number(idx)
            }
        }
        buffer = arr[sortedIdx + 1]
        arr[sortedIdx + 1] = slicedArr[minIdx]
        arr[minIdx + (sortedIdx + 1)] = buffer
        ++sortedIdx;
    }
    return arr;
}
