export function zScoreFilter(values: number[]) {
    // remove outliers >2std from mean
    const mean = values.reduce((a,b)=>a+b,0)/values.length;
    const std = Math.sqrt(values.reduce((s,v)=>s+(v-mean)**2,0)/values.length);
    return values.filter(v => Math.abs(v-mean)/std < 2);
}
